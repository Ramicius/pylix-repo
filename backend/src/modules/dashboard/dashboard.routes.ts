import { FastifyInstance } from "fastify";
import { z } from "zod";
import bcrypt from "bcryptjs";
import { verifySession } from "../../middlewares/session";
import {
  getCompanyById,
  updateCompanyDetails,
  updateCompanyPassword,
} from "../company/company.service";
import Coin from "../coin/coin.model";
import Transaction from "../transaction/transaction.model";
import { companyObjectId, assertCoinOwnership } from "../../utils/coin";
import { mintNow } from "../transaction/transaction.service";
import { airdropIfNeeded } from "../../solana/signer";
import { createMintOnSolana, createATAIfMissing, mintTo } from "../../solana/token";
import { getMint as splGetMint } from "@solana/spl-token";
import { PublicKey } from "@solana/web3.js";
import { setMintAuthority } from "../../solana/token";
import { getPlatformPublicKey } from "../../solana/signer";
import { getConnection } from "../../solana/client";
import { env } from "../../config/env";
import { startOfDay } from "date-fns";
import { toZonedTime, fromZonedTime } from "date-fns-tz";

export async function dashboardRoutes(app: FastifyInstance) {
  app.addHook("preHandler", verifySession);

  app.get("/v1/dashboard/me", async (req, reply) => {
    const company = await getCompanyById(req.company!.id);
    if (!company) return reply.status(404).send({ error: "Company not found" });
    return reply.send(company);
  });

  app.patch("/v1/dashboard/me", async (req, reply) => {
    const Body = z.object({
      name: z.string().min(2).optional(),
      email: z.string().email().optional(),
      logo: z.string().optional(),
    });
    const parsed = Body.safeParse(req.body);
    if (!parsed.success) {
      return reply.status(400).send({ error: "Invalid body", details: parsed.error.flatten() });
    }

    const company = await getCompanyById(req.company!.id);
    if (!company) return reply.status(404).send({ error: "Company not found" });

    const updated = await updateCompanyDetails(company.email, parsed.data);
    return reply.send(updated);
  });

  app.patch("/v1/dashboard/me/password", async (req, reply) => {
    const Body = z.object({
      password: z.string().min(12),
    });
    const parsed = Body.safeParse(req.body);
    if (!parsed.success) {
      return reply.status(400).send({ error: "Invalid body", details: parsed.error.flatten() });
    }

    const company = await getCompanyById(req.company!.id);
    if (!company) return reply.status(404).send({ error: "Company not found" });

    const passwordHash = await bcrypt.hash(parsed.data.password, 12);
    const updated = await updateCompanyPassword(company.email, passwordHash);
    return reply.send(updated);
  });

  app.get("/v1/dashboard/coins", async (req, reply) => {
    const list = await Coin.find({ companyId: companyObjectId(req.company!.id) }).lean();
    return reply.send(list);
  });

  app.get("/v1/dashboard/coins/:id", async (req, reply) => {
    const { id } = req.params as { id: string };
    try {
      const coin = await assertCoinOwnership(id, req.company!.id);
      return reply.send(coin);
    } catch (err: any) {
      return reply.status(err.statusCode || 500).send({ error: err.message || "Internal Server Error" });
    }
  });

  app.get("/v1/dashboard/config/recipient", async (_req, reply) => {
    const address = env.RECIPIENT_ADDRESS;
    if (!address) {
      return reply.status(500).send({ error: "RECIPIENT_ADDRESS is not configured" });
    }
    return reply.send({ address });
  });

  app.get("/v1/dashboard/config/minting-authority", async (_req, reply) => {
    return reply.send({ address: getPlatformPublicKey().toBase58() });
  });

  app.post("/v1/dashboard/coins/mint-on-chain", async (req, reply) => {
    const Body = z.object({
      name: z.string().min(2).max(32),
      symbol: z.string().regex(/^[A-Z0-9]{2,10}$/),
      supply: z.string().regex(/^\d+$/),
      metadataUri: z.string().url().optional(),
    });

    const parsed = Body.safeParse(req.body);
    if (!parsed.success) {
      return reply.status(400).send({ error: "Invalid body", details: parsed.error.flatten() });
    }

    const recipient = env.RECIPIENT_ADDRESS;
    if (!recipient) {
      return reply.status(500).send({ error: "RECIPIENT_ADDRESS is not configured" });
    }

    try {
      await airdropIfNeeded();
      const { mint } = await createMintOnSolana({ decimals: 9 });
      const owner = new PublicKey(recipient);
      const ata = await createATAIfMissing(owner, mint);
      const baseUnits = BigInt(parsed.data.supply) * 10n ** 9n;
      const sigMint = await mintTo({ mint, destination: ata, amount: baseUnits });

      const conn = getConnection();
      const mintInfo = await splGetMint(conn, mint, "confirmed");
      const platformPk = getPlatformPublicKey().toBase58();

      const coin = await Coin.create({
        companyId: companyObjectId(req.company!.id),
        name: parsed.data.name,
        symbol: parsed.data.symbol,
        decimals: 9,
        initialSupply: parsed.data.supply,
        currentSupply: parsed.data.supply,
        mintAddress: mint.toBase58(),
        metadataUri: parsed.data.metadataUri ?? "https://example.com/metadata.json",
        treasuryPubkey: platformPk,
        authorities: {
          mint: mintInfo.mintAuthority?.toBase58() ?? platformPk,
          freeze: mintInfo.freezeAuthority?.toBase58() ?? null,
        },
        status: "active",
      });

      return reply.status(201).send({
        mint: mint.toBase58(),
        ata: ata.toBase58(),
        txSigMint: sigMint,
        coin,
      });
    } catch (err: any) {
      req.log.error({ err }, "dashboard mint-on-chain failed");
      return reply.status(500).send({ error: "Internal Server Error", detail: err?.message });
    }
  });

  app.post("/v1/dashboard/coins/:id/mint", async (req, reply) => {
    const { id } = req.params as { id: string };
    const Body = z.object({
      amount: z.string().regex(/^\d+$/),
      userWallet: z.string().min(32).max(44),
      idempotencyKey: z.string().min(10).max(100),
    });

    const parsed = Body.safeParse(req.body);
    if (!parsed.success) {
      return reply.status(400).send({ error: "Invalid body", details: parsed.error.flatten() });
    }

    try {
      const res = await mintNow({
        coinId: id,
        companyId: req.company!.id,
        amount: parsed.data.amount,
        userWallet: parsed.data.userWallet,
        idempotencyKey: parsed.data.idempotencyKey,
      });
      return reply.send(res);
    } catch (err: any) {
      const status = err.statusCode || 500;
      return reply.status(status).send({ error: err.message || "Internal Server Error" });
    }
  });

  app.post("/v1/dashboard/coins/:id/transfer-ownership", async (req, reply) => {
    const { id } = req.params as { id: string };
    const Body = z.object({
      newMintAuthority: z.string().min(32).max(44),
    });

    const parsed = Body.safeParse(req.body);
    if (!parsed.success) {
      return reply.status(400).send({ error: "Invalid body", details: parsed.error.flatten() });
    }

    try {
      const coin = await assertCoinOwnership(id, req.company!.id);
      const platformPK = getPlatformPublicKey().toBase58();

      if (coin.authorities.mint && coin.authorities.mint !== platformPK) {
        return reply.status(400).send({ error: "Cannot transfer ownership of a coin with a custom mint authority" });
      }

      const mint = new PublicKey(coin.mintAddress!);
      const newMintAuthPK = new PublicKey(parsed.data.newMintAuthority);

      const sig = await setMintAuthority({
        mint,
        newAuthority: newMintAuthPK,
        type: "MintTokens",
      });

      await Coin.findByIdAndUpdate(id, {
        authorities: {
          mint: parsed.data.newMintAuthority,
          freeze: coin.authorities.freeze,
        },
      });

      return reply.send({ message: "Ownership transferred", transactionSignature: sig });
    } catch (err: any) {
      req.log.error({ err }, "Failed to transfer coin ownership");
      return reply.status(500).send({ error: "Internal Server Error" });
    }
  });

  app.get("/v1/dashboard/transactions", async (req, reply) => {
    const transactions = await Transaction.find({ CompanyId: companyObjectId(req.company!.id) })
      .populate({ path: "CoinId", model: Coin, select: "_id symbol name" })
      .sort({ createdAt: -1 })
      .lean();
    return reply.send(transactions);
  });

  app.get("/v1/dashboard/transactions/sparkline/:coinId", async (req, reply) => {
    const { coinId } = req.params as { coinId: string };
    const Query = z.object({
      since: z.string().datetime().optional(),
    });
    const parsed = Query.safeParse(req.query);

    try {
      await assertCoinOwnership(coinId, req.company!.id);

      const tz = "America/Los_Angeles";
      const now = new Date();
      const nowInLA = toZonedTime(now, tz);
      const laMidnight = startOfDay(nowInLA);
      const startOfTodayLA = fromZonedTime(laMidnight, tz);

      const filter: Record<string, unknown> = {
        CoinId: coinId,
        CompanyId: companyObjectId(req.company!.id),
        createdAt: { $gte: startOfTodayLA },
      };

      const data = await Transaction.find(filter).sort({ createdAt: 1 }).lean();
      return reply.send(data);
    } catch (err: any) {
      return reply.status(err.statusCode || 500).send({ error: err.message || "Internal Server Error" });
    }
  });

  app.get("/v1/dashboard/transactions/last-week", async (req, reply) => {
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

    const transactions = await Transaction.find({
      CompanyId: companyObjectId(req.company!.id),
      createdAt: { $gte: sevenDaysAgo },
    })
      .sort({ createdAt: 1 })
      .lean();

    const MS_IN_DAY = 24 * 60 * 60 * 1000;
    const buckets: Record<number, Array<{ CoinId: string; count: number }>> = {
      1: [],
      2: [],
      3: [],
      4: [],
      5: [],
      6: [],
      7: [],
    };

    transactions.forEach((tx) => {
      const createdAt = tx.createdAt instanceof Date ? tx.createdAt : new Date(tx.createdAt);
      const diffDays = Math.floor((createdAt.getTime() - sevenDaysAgo.getTime()) / MS_IN_DAY);
      const key = diffDays + 1;

      const existingCoinIndex = buckets[key].findIndex(
        (item) => item.CoinId.toString() === tx.CoinId.toString()
      );
      if (existingCoinIndex !== -1) {
        buckets[key][existingCoinIndex].count += Number(tx.amount);
      } else {
        buckets[key].push({ CoinId: String(tx.CoinId), count: Number(tx.amount) });
      }
    });

    return reply.send(buckets);
  });
}
