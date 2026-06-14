import { FastifyInstance } from "fastify";
import { rotateCompanyApiKey } from "./company.service";
import { verifySession } from "../../middlewares/session";

export async function apiKeyRoutes(app: FastifyInstance) {
  app.addHook("preHandler", verifySession);

  app.post("/v1/api-keys/rotate", async (req, reply) => {
    try {
      const res = await rotateCompanyApiKey(req.company!.id);
      return reply.status(201).send({ apiKey: res.apiKey });
    } catch (err: any) {
      req.log.error({ err }, "api key rotation failed");
      return reply.status(500).send({ error: "Internal Server Error" });
    }
  });
}
