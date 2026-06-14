import Fastify from "fastify";
import cors from "@fastify/cors";
import rateLimit from "@fastify/rate-limit";
import { env, allowedOrigins } from "./config/env";
import { registerRoutes } from "./routes";
import { mongoReady } from "./db/mongo";

export function buildApp() {
  const app = Fastify({
    logger: {
      level: process.env.LOG_LEVEL || "info",
      transport:
        process.env.NODE_ENV === "development"
          ? { target: "pino-pretty", options: { colorize: true } }
          : undefined,
    },
  });

  app.register(cors, {
    origin: env.NODE_ENV === "development" ? true : allowedOrigins,
    credentials: true,
    methods: ["GET", "POST", "PATCH", "OPTIONS"],
  });

  app.register(rateLimit, { max: 300, timeWindow: "1 minute" });

  app.get("/readyz", async () => ({
    mongo: mongoReady(),
  }));

  app.register(registerRoutes);

  app.setErrorHandler((err, _req, reply) => {
    app.log.error({ err }, "Unhandled error");
    reply.status(500).send({ error: "Internal Server Error" });
  });

  return app;
}
