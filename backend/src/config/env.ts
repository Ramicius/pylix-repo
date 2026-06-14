import { z } from "zod";

const EnvSchema = z.object({
  NODE_ENV: z.enum(["development", "production", "test"]).default("development"),
  PORT: z.coerce.number().default(4000),
  ALLOWED_ORIGINS: z.string().default("http://localhost:3000"),

  MONGODB_URI: z.string().min(1, "MONGODB_URI is required"),
  ADMIN_SECRET: z.string().min(8, "ADMIN_SECRET is required"),
  NEXTAUTH_SECRET: z.string().min(8, "NEXTAUTH_SECRET is required"),
  SOLANA_RPC_URL: z.string().min(1, "SOLANA_RPC_URL is required"),
  PLATFORM_SIGNER_SECRET: z.string().min(1, "PLATFORM_SIGNER_SECRET is required"),
  RECIPIENT_ADDRESS: z.string().optional(),
});

const parsed = EnvSchema.safeParse(process.env);
if (!parsed.success) {
  console.error("Invalid environment variables", parsed.error);
  process.exit(1);
}

export const env = parsed.data;

export const allowedOrigins = env.ALLOWED_ORIGINS.split(",").map((o) => o.trim());
