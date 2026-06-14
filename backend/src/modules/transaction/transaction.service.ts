import { Connection, PublicKey, Transaction, sendAndConfirmTransaction } from "@solana/web3.js";
import {
  getAssociatedTokenAddress,
  createAssociatedTokenAccountInstruction,
  createTransferCheckedInstruction,
  createMintToCheckedInstruction,
  getMint as splGetMint,
} from "@solana/spl-token";
import Coin from "../coin/coin.model";
import TransactionModel from "./transaction.model";
import { getConnection } from "../../solana/client";
import { getPlatformKeypair } from "../../solana/signer";
import { assertCoinOwnership } from "../../utils/coin";

interface SendRequest {
  coinId: string;
  companyId: string;
  userWallet: string;
  amount: string;
  idempotencyKey: string;
}

function toBaseUnits(amountStr: string, decimals: number): bigint {
  if (!/^\d+$/.test(amountStr)) throw { statusCode: 400, message: "Amount must be an integer string" };
  return BigInt(amountStr) * 10n ** BigInt(decimals);
}

async function ensureAta(conn: Connection, payer: PublicKey, owner: PublicKey, mint: PublicKey) {
  const ata = await getAssociatedTokenAddress(mint, owner);
  const info = await conn.getAccountInfo(ata);
  const instructions = [];

  if (!info) {
    instructions.push(createAssociatedTokenAccountInstruction(payer, ata, owner, mint));
  }

  return { ata, instructions };
}

async function fetchCoinForCompany(coinId: string, companyId: string) {
  const coin = await assertCoinOwnership(coinId, companyId);

  if (coin.mintAddress == null || typeof coin.decimals !== "number") {
    throw { statusCode: 400, message: "Coin not configured" };
  }

  return coin.toObject ? coin.toObject() : coin;
}

async function recordTransaction(params: {
  companyId: string;
  coinId: string;
  userWallet: string;
  amount: string;
  idempotencyKey: string;
  signature: string;
}) {
  return TransactionModel.create({
    CompanyId: params.companyId,
    CoinId: params.coinId,
    userWallet: params.userWallet,
    amount: params.amount,
    signature: params.signature,
    idempotencyKey: params.idempotencyKey,
  });
}

export async function transferNow(req: SendRequest) {
  const { coinId, userWallet, amount, idempotencyKey, companyId } = req;

  const dupe = await TransactionModel.findOne({ CompanyId: companyId, idempotencyKey }).lean();
  if (dupe) {
    return { ok: true, signature: dupe.signature };
  }

  const conn = getConnection();
  const signer = getPlatformKeypair();
  const coin = await fetchCoinForCompany(coinId, companyId);
  const mint = new PublicKey(coin.mintAddress!);
  const decimals = coin.decimals;
  const baseUnits = toBaseUnits(amount, decimals);

  if (baseUnits <= 0n) {
    throw { statusCode: 400, message: "Invalid amount" };
  }

  const treasuryOwner = new PublicKey(coin.treasuryPubkey || signer.publicKey.toBase58());
  const userWalletPubkey = new PublicKey(userWallet);

  if (!treasuryOwner.equals(signer.publicKey)) {
    throw {
      statusCode: 400,
      message: "Treasury wallet is not platform-controlled; transfer requires treasury signer",
    };
  }

  const { ata: fromAta } = await ensureAta(conn, signer.publicKey, treasuryOwner, mint);
  const { ata: toAta, instructions: toAtaInstructions } = await ensureAta(
    conn,
    signer.publicKey,
    userWalletPubkey,
    mint
  );

  const instructions = [...toAtaInstructions];
  instructions.push(
    createTransferCheckedInstruction(fromAta, mint, toAta, treasuryOwner, baseUnits, decimals)
  );

  const tx = new Transaction().add(...instructions);
  tx.feePayer = signer.publicKey;
  tx.recentBlockhash = (await conn.getLatestBlockhash()).blockhash;

  const sig = await sendAndConfirmTransaction(conn, tx, [signer]);

  await recordTransaction({ companyId, coinId, userWallet, amount, idempotencyKey, signature: sig });

  return { ok: true, signature: sig };
}

export async function mintNow(req: SendRequest) {
  const { coinId, userWallet, amount, idempotencyKey, companyId } = req;

  const dupe = await TransactionModel.findOne({ CompanyId: companyId, idempotencyKey }).lean();
  if (dupe) {
    return { ok: true, signature: dupe.signature };
  }

  const conn = getConnection();
  const signer = getPlatformKeypair();
  const coin = await fetchCoinForCompany(coinId, companyId);
  const mint = new PublicKey(coin.mintAddress!);
  const decimals = coin.decimals;
  const baseUnits = toBaseUnits(amount, decimals);

  if (baseUnits <= 0n) {
    throw { statusCode: 400, message: "Invalid amount" };
  }

  const mintInfo = await splGetMint(conn, mint, "confirmed");

  if (!mintInfo.mintAuthority) {
    throw { statusCode: 400, message: "Mint authority is null (locked); cannot mint" };
  }

  if (!mintInfo.mintAuthority.equals(signer.publicKey)) {
    throw {
      statusCode: 403,
      message: `Not current mint authority. On-chain=${mintInfo.mintAuthority.toBase58()} platform=${signer.publicKey.toBase58()}`,
    };
  }

  const userWalletPubkey = new PublicKey(userWallet);
  const { ata: toAta, instructions: toAtaInstructions } = await ensureAta(
    conn,
    signer.publicKey,
    userWalletPubkey,
    mint
  );

  const instructions = [...toAtaInstructions];
  instructions.push(createMintToCheckedInstruction(mint, toAta, signer.publicKey, baseUnits, decimals));

  const tx = new Transaction().add(...instructions);
  tx.feePayer = signer.publicKey;
  tx.recentBlockhash = (await conn.getLatestBlockhash()).blockhash;

  const sig = await sendAndConfirmTransaction(conn, tx, [signer]);

  await recordTransaction({ companyId, coinId, userWallet, amount, idempotencyKey, signature: sig });

  const currentInitialSupply = coin.initialSupply || "0";
  const newInitialSupply = (BigInt(currentInitialSupply) + BigInt(amount)).toString();
  await Coin.findByIdAndUpdate(coinId, { initialSupply: newInitialSupply, currentSupply: newInitialSupply });

  return { ok: true, signature: sig };
}
