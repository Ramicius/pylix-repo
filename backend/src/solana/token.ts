import {
    createMint,
    getOrCreateAssociatedTokenAccount,
    mintTo as splMintTo,
    setAuthority,
    AuthorityType,
} from "@solana/spl-token";
import { Keypair, PublicKey, TransactionSignature } from "@solana/web3.js";
import { getConnection } from "./client";
import { getPlatformKeypair } from "./signer";

// Create a new SPL token mint on Solana
export async function createMintOnSolana(opts: {
    decimals: number;
    mintAuthority?: PublicKey;
    freezeAuthority?: PublicKey | null;
}): Promise<{ mint: PublicKey; sig: TransactionSignature }> {
    const conn = getConnection();
    const payer = getPlatformKeypair();
    const mintAuthority = opts.mintAuthority ?? payer.publicKey;
    const freezeAuthority = opts.freezeAuthority ?? null;

    // Create the mint account on Solana
    const mintPubkey = await createMint(
        conn,
        payer,
        mintAuthority,
        freezeAuthority,
        opts.decimals
    );

    return { mint: mintPubkey, sig: "" as TransactionSignature };
}

// Create an associated token account (ATA) for the given owner and mint if it doesn't exist
export async function createATAIfMissing(owner: PublicKey, mint: PublicKey) {
    const conn = getConnection();
    const payer = getPlatformKeypair();
    const ata = await getOrCreateAssociatedTokenAccount(conn, payer, mint, owner, true);
    return ata.address;
}

// Mint tokens to a specified destination account
export async function mintTo(opts: {
    mint: PublicKey;
    destination: PublicKey;
    amount: bigint;
}): Promise<TransactionSignature> {
    const conn = getConnection();
    const payer = getPlatformKeypair();
    
    const sig = await splMintTo(conn, payer, opts.mint, opts.destination, payer, opts.amount);
    return sig;
}

// Set a new authority for the given mint
export async function setMintAuthority(opts: {
    mint: PublicKey;
    newAuthority: PublicKey | null;
    type: "MintTokens" | "FreezeAccount";
}): Promise<TransactionSignature> {
    const conn = getConnection();
    const payer = getPlatformKeypair();
    const authorityType = opts.type === "MintTokens" ? AuthorityType.MintTokens : AuthorityType.FreezeAccount;
    const sig = await setAuthority(conn, payer, opts.mint, payer.publicKey, authorityType, opts.newAuthority);
    return sig;
}