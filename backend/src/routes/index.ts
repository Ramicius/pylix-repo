import { FastifyInstance } from "fastify";
import { companyRoutes } from "../modules/company/company.routes";
import { coinRoutes } from "../modules/coin/coin.routes";
import { apiKeyRoutes } from "../modules/company/apikey.routes";
import { awardRoutes } from "../modules/transaction/transaction.routes";
import { solanaRoutes } from "../modules/solana/solana.routes";
import { apiRoutes } from "../modules/api/api.routes";
import { authRoutes } from "../modules/auth/auth.routes";
import { dashboardRoutes } from "../modules/dashboard/dashboard.routes";
import { registerDevRoutes } from "../modules/dev/dev.routes";

export async function registerRoutes(app: FastifyInstance) {
  app.get("/", async () => ({ name: "Pylix API", version: "1.0.0" }));
  app.get("/healthz", async () => ({ ok: true }));

  await authRoutes(app);
  await dashboardRoutes(app);
  await companyRoutes(app);
  await apiKeyRoutes(app);
  await coinRoutes(app);
  await awardRoutes(app);
  await solanaRoutes(app);
  await apiRoutes(app);
  registerDevRoutes(app);
}
