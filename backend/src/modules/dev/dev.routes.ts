import { FastifyInstance } from "fastify";
import { env } from "../../config/env";
import { verifySession } from "../../middlewares/session";
import Coin from "../coin/coin.model";
import Transaction from "../transaction/transaction.model";
import { companyObjectId } from "../../utils/coin";

/** Dev-only routes for seeding demo data. Not registered in production. */
export async function devRoutes(app: FastifyInstance) {
  app.addHook("preHandler", verifySession);

  app.post("/v1/dev/seed/demo-transaction", async (req, reply) => {
    const allCoins = await Coin.find({ companyId: companyObjectId(req.company!.id) }).select("_id initialSupply currentSupply companyId");
    if (allCoins.length === 0) {
      return reply.status(400).send({ error: "No coins available for demo seed" });
    }

    const coin = allCoins[Math.floor(Math.random() * allCoins.length)];
    const transactionAmount = Math.floor(Math.random() * (Number(coin.initialSupply) * 0.01 - 10 + 1)) + 10;

    const dummyWallet = KeypairLikeId();
    const idempotencyKey = `demo_${Date.now()}_${Math.random().toString(36).slice(2)}`;

    const newTransaction = await Transaction.create({
      CompanyId: coin.companyId,
      CoinId: coin._id,
      userWallet: dummyWallet,
      amount: transactionAmount.toString(),
      signature: "DEMO_ONLY_NOT_ON_CHAIN",
      idempotencyKey,
    });

    return reply.send({
      message: "Demo transaction created (not a real on-chain transfer)",
      transaction: newTransaction,
    });
  });
}

function KeypairLikeId() {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  return Array(44)
    .fill(0)
    .map(() => chars.charAt(Math.floor(Math.random() * chars.length)))
    .join("");
}

export function registerDevRoutes(app: FastifyInstance) {
  if (env.NODE_ENV === "development") {
    app.register(devRoutes);
  }
}
