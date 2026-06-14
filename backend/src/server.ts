import "dotenv/config";
import { env } from "./config/env";
import { buildApp } from "./app";
import { connectMongo } from "./db/mongo";

async function start() {
  await connectMongo(env.MONGODB_URI);

  const app = buildApp();

  await app.listen({ port: env.PORT, host: "0.0.0.0" });
  console.log(`Pylix API running at http://localhost:${env.PORT}`);
}

start().catch((err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});
