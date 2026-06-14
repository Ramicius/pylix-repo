import { FastifyInstance } from "fastify";
import { z } from "zod";
import { verifyApiKey } from "../../middlewares/apikey";
import { transferNow } from "./transaction.service";

export async function awardRoutes(app: FastifyInstance) {
  app.addHook("preHandler", verifyApiKey);

  app.post("/v1/transactions/transfer", async (req, reply) => {
    const Body = z.object({
      coinId: z.string(),
      amount: z.string().regex(/^\d+$/),
      userWallet: z.string().min(32).max(44),
      idempotencyKey: z.string().min(10).max(100),
    });

    const parsed = Body.safeParse(req.body);
    if (!parsed.success) {
      return reply.status(400).send({ error: "Invalid body", details: parsed.error.flatten() });
    }

    try {
      const res = await transferNow({
        ...parsed.data,
        companyId: req.company!.id,
      });
      return reply.status(200).send(res);
    } catch (err: any) {
      return reply.status(err.statusCode || 500).send({ error: err.message || "Internal Server Error" });
    }
  });
}
