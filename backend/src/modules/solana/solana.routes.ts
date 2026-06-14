import { FastifyInstance } from "fastify";
import { z } from "zod";
import { verifyApiKey } from "../../middlewares/apikey";
import { airdropIfNeeded } from "../../solana/signer";
import { createMintOnSolana, createATAIfMissing, mintTo } from "../../solana/token";
import { getMint as splGetMint } from "@solana/spl-token";
import { Keypair, PublicKey } from "@solana/web3.js";
import { getConnection } from "../../solana/client";

export async function solanaRoutes(app: FastifyInstance) {
  app.addHook("preHandler", verifyApiKey);

  app.post("/v1/solana/get-burner-address", async (_req, reply) => {
    try {
      const burner = Keypair.generate();
      return reply.send({ burnerAddress: burner.publicKey.toBase58() });
    } catch (err: any) {
      return reply.status(500).send({ error: "Internal Server Error", detail: err?.message || String(err) });
    }
  });

  app.post("/v1/solana/mints", async (req, reply) => {
    const Body = z.object({
      decimals: z.number().int().min(0).max(9).default(9),
      recipient: z.string().min(32).max(44),
      amount: z.string().regex(/^\d+$/).default("1000000000"),
      metadata: z
        .object({
          name: z.string().min(1),
          symbol: z.string().regex(/^[A-Z0-9]{2,10}$/),
          uri: z.string().url(),
        })
        .optional(),
    });

    const parsed = Body.safeParse(req.body);
    if (!parsed.success) {
      return reply.status(400).send({ error: "Invalid body", details: parsed.error.flatten() });
    }

    try {
      await airdropIfNeeded();
      const { mint } = await createMintOnSolana({ decimals: parsed.data.decimals });
      const owner = new PublicKey(parsed.data.recipient);
      const ata = await createATAIfMissing(owner, mint);
      const amount = BigInt(parsed.data.amount);
      const sigMint = await mintTo({ mint, destination: ata, amount });

      const conn = getConnection();
      const mintInfo = await splGetMint(conn, mint, "confirmed");

      return reply.status(201).send({
        mint: mint.toBase58(),
        ata: ata.toBase58(),
        txSigMint: sigMint,
        authorities_mint: mintInfo.mintAuthority ? mintInfo.mintAuthority.toBase58() : null,
        authorities_freeze: mintInfo.freezeAuthority ? mintInfo.freezeAuthority.toBase58() : null,
      });
    } catch (err: any) {
      req.log.error({ err }, "solana mint route failed");
      return reply.status(500).send({ error: "Internal Server Error", detail: err?.message || String(err) });
    }
  });
}
