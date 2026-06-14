import { FastifyInstance } from "fastify";
import { z } from "zod";
import { verifyUserApiKey } from "../../middlewares/apikey";
import Transaction from "../transaction/transaction.model";
import { companyObjectId } from "../../utils/coin";
import { mintNow } from "../transaction/transaction.service";

export async function apiRoutes(app: FastifyInstance) {
  app.addHook("preHandler", verifyUserApiKey);

  app.post("/v1/transaction", async (req, reply) => {
    const Body = z.object({
      CoinId: z.string(),
      userWallet: z.string().min(32).max(44),
      amount: z.string().regex(/^\d+$/),
      idempotencyKey: z.string().min(10).max(100),
    });

    const parsed = Body.safeParse(req.body);
    if (!parsed.success) {
      return reply.status(400).send({ error: "Invalid body", details: parsed.error.flatten() });
    }

    try {
      const result = await mintNow({
        coinId: parsed.data.CoinId,
        companyId: req.company!.id,
        userWallet: parsed.data.userWallet,
        amount: parsed.data.amount,
        idempotencyKey: parsed.data.idempotencyKey,
      });

      const transaction = await Transaction.findOne({
        CompanyId: companyObjectId(req.company!.id),
        idempotencyKey: parsed.data.idempotencyKey,
      }).lean();

      return reply.send({
        id: transaction?._id,
        userWallet: parsed.data.userWallet,
        amount: parsed.data.amount,
        signature: result.signature,
        idempotencyKey: parsed.data.idempotencyKey,
        status: "Completed",
        createdAt: transaction?.createdAt,
        updatedAt: transaction?.updatedAt,
      });
    } catch (err: any) {
      return reply.status(err.statusCode || 500).send({ error: err.message || "Internal Server Error" });
    }
  });

  app.get("/v1/transaction", async (req, reply) => {
    const transactions = await Transaction.find({ CompanyId: companyObjectId(req.company!.id) });
    return reply.send(transactions);
  });

  app.get("/v1/transaction/:id", async (req, reply) => {
    const { id } = req.params as { id: string };
    const transaction = await Transaction.findOne({
      _id: id,
      CompanyId: companyObjectId(req.company!.id),
    });

    if (!transaction) {
      return reply.status(404).send({ error: "Transaction not found" });
    }
    return reply.send(transaction);
  });
}
