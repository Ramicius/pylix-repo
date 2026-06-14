"use server";

import { backendFetch } from "@/lib/api-client";
import type { ICompany } from "@/lib/types";

export async function getCompanyProfile(): Promise<ICompany | null> {
  const { ok, data } = await backendFetch<ICompany>("/v1/dashboard/me");
  if (!ok) return null;
  return data;
}

export async function updateCompanyDetails(updatedData: {
  name?: string;
  email?: string;
  logo?: string;
}) {
  const { ok, data } = await backendFetch<ICompany>("/v1/dashboard/me", {
    method: "PATCH",
    body: JSON.stringify(updatedData),
  });
  if (!ok) throw new Error("Failed to update company");
  return data;
}

export async function updateCompanyPassword(password: string) {
  const { ok, data } = await backendFetch<ICompany>("/v1/dashboard/me/password", {
    method: "PATCH",
    body: JSON.stringify({ password }),
  });
  if (!ok) throw new Error("Failed to update password");
  return data;
}

export async function rotateApiKey() {
  const { ok, data } = await backendFetch<{ apiKey: string }>("/v1/api-keys/rotate", {
    method: "POST",
    body: JSON.stringify({}),
  });
  if (!ok) throw new Error("Failed to rotate API key");
  return data;
}

/** @deprecated Use getCompanyProfile — kept for login redirect compatibility */
export async function getCompanyByEmail(_email: string) {
  return getCompanyProfile();
}
