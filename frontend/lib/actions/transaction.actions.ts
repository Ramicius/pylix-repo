"use server";

import { backendFetch } from "@/lib/api-client";
import type { ITransaction } from "@/lib/types";

export async function getCompanyTransactions(_companyId?: string): Promise<ITransaction[]> {
  const { ok, data } = await backendFetch<ITransaction[]>("/v1/dashboard/transactions");
  if (!ok) return [];
  return data;
}

export async function getTransactionsLastWeek(_companyId?: string) {
  const { ok, data } = await backendFetch<Record<number, Array<{ CoinId: string; count: number }>>>(
    "/v1/dashboard/transactions/last-week"
  );
  if (!ok) return { 1: [], 2: [], 3: [], 4: [], 5: [], 6: [], 7: [] };
  return data;
}

/** Dev-only: seeds a demo transaction via backend (not on-chain). */
export async function createDemoTransaction() {
  const { ok, data } = await backendFetch("/v1/dev/seed/demo-transaction", {
    method: "POST",
    body: JSON.stringify({}),
  });
  if (!ok) {
    throw new Error((data as { error?: string })?.error || "Demo seed unavailable (dev mode only)");
  }
  return data;
}

/** @deprecated Use createDemoTransaction */
export async function createDummyTransaction() {
  return createDemoTransaction();
}

export async function createTransaction() {
  throw new Error("Direct transaction creation is not supported — use the game API");
}
