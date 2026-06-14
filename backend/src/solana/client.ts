import { Connection, Commitment } from "@solana/web3.js";
import { env } from "../config/env";

const COMMITMENT: Commitment = "confirmed";

let conn: Connection | null = null;

// Singleton pattern to get or create the Solana connection
export function getConnection() {
    if (!conn) {
        if (!env.SOLANA_RPC_URL) {
            throw new Error("SOLANA_RPC_URL is not set");
        }
        conn = new Connection(env.SOLANA_RPC_URL, COMMITMENT);
    }
    return conn;
}