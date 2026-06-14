"use server";

import { backendFetch } from "@/lib/api-client";
import type { ICoin } from "@/lib/types";

export async function getCoinsByCompanyId(_companyId?: string): Promise<ICoin[]> {
  const { ok, data } = await backendFetch<ICoin[]>("/v1/dashboard/coins");
  if (!ok) return [];
  return data;
}

export async function getCoinById(coinId: string): Promise<ICoin | null> {
  const { ok, data } = await backendFetch<ICoin>(`/v1/dashboard/coins/${coinId}`);
  if (!ok) return null;
  return data;
}

export async function getRecipientAddress() {
  const { ok, data } = await backendFetch<{ address: string }>("/v1/dashboard/config/recipient");
  if (!ok) throw new Error("Recipient address is not configured");
  return data;
}

export async function getMintingAuthorityAddress() {
  const { ok, data } = await backendFetch<{ address: string }>("/v1/dashboard/config/minting-authority");
  if (!ok) throw new Error("Minting authority is not configured");
  return data;
}

export async function createCoinOnChain(input: {
  name: string;
  symbol: string;
  supply: string;
  metadataUri?: string;
}) {
  const { ok, data, status } = await backendFetch<{
    mint: string;
    ata: string;
    txSigMint: string;
    coin: ICoin;
  }>("/v1/dashboard/coins/mint-on-chain", {
    method: "POST",
    body: JSON.stringify(input),
  });

  if (!ok) {
    throw new Error((data as { error?: string })?.error || `Failed to create coin (${status})`);
  }

  return data;
}

export async function mintCoinSupply(
  coinId: string,
  input: { amount: string; userWallet: string; idempotencyKey: string }
) {
  const { ok, data, status } = await backendFetch<{ ok: boolean; signature: string }>(
    `/v1/dashboard/coins/${coinId}/mint`,
    {
      method: "POST",
      body: JSON.stringify(input),
    }
  );

  if (!ok) {
    throw new Error((data as { error?: string })?.error || `Mint failed (${status})`);
  }

  return data;
}

export async function transferCoinOwnership(coinId: string, newMintAuthority: string) {
  const { ok, data, status } = await backendFetch<{ message: string; transactionSignature: string }>(
    `/v1/dashboard/coins/${coinId}/transfer-ownership`,
    {
      method: "POST",
      body: JSON.stringify({ newMintAuthority }),
    }
  );

  if (!ok) {
    throw new Error((data as { error?: string })?.error || `Transfer failed (${status})`);
  }

  return data;
}

export async function getSparklineData({ coinId }: { coinId: string; availableData?: string[] | null }) {
  const { ok, data } = await backendFetch(`/v1/dashboard/transactions/sparkline/${coinId}`);
  if (!ok) return [];
  return data;
}

/** @deprecated Use createCoinOnChain */
export async function createNewCoin() {
  throw new Error("createNewCoin is deprecated — use createCoinOnChain");
}
