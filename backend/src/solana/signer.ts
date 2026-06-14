import { Keypair, LAMPORTS_PER_SOL, PublicKey } from "@solana/web3.js";
import bs58 from "bs58";
import { env } from "../config/env";
import { getConnection } from "./client";

let cachedKeypair: Keypair | null = null;

// Parses a secret key from either a base58 string or a JSON array string
function parseSecret(secret: string): Uint8Array {
    const trimmed = secret.trim();
    if (trimmed.startsWith("[")) {
        const arr = JSON.parse(trimmed) as number[];
        return Uint8Array.from(arr);
    }
    return bs58.decode(trimmed);
}

// Singleton pattern to get or create the platform Keypair
export function getPlatformKeypair(): Keypair {
    if (cachedKeypair) return cachedKeypair;
    if (!env.PLATFORM_SIGNER_SECRET) {
        throw new Error("PLATFORM_SIGNER_SECRET is not set");
    }
    const secret = parseSecret(env.PLATFORM_SIGNER_SECRET);
    cachedKeypair = Keypair.fromSecretKey(secret);
    return cachedKeypair;
}

// Get the public key of the platform Keypair
export function getPlatformPublicKey(): PublicKey {
    return getPlatformKeypair().publicKey;
}

// Airdrop SOL to the platform account if its balance is below the specified minimum
export async function airdropIfNeeded(minSolBalance = 0.5) {
    const conn = getConnection();
    const kp = getPlatformKeypair();
    const bal = await conn.getBalance(kp.publicKey);
    if (bal / LAMPORTS_PER_SOL < minSolBalance) {
        const {blockhash, lastValidBlockHeight} = await conn.getLatestBlockhash();
        const sig = await conn.requestAirdrop(kp.publicKey, LAMPORTS_PER_SOL);

        await conn.confirmTransaction({signature: sig, blockhash, lastValidBlockHeight});
    }
    return kp.publicKey.toBase58();
}