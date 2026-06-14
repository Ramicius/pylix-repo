import { FastifyRequest, FastifyReply } from "fastify";
import { jwtVerify } from "jose";
import { env } from "../config/env";

export async function verifySession(req: FastifyRequest, reply: FastifyReply) {
  const auth = req.headers.authorization;
  if (!auth?.startsWith("Bearer ")) {
    return reply.status(401).send({ error: "Unauthorized" });
  }

  const token = auth.slice(7);
  try {
    const { payload } = await jwtVerify(token, new TextEncoder().encode(env.NEXTAUTH_SECRET));
    const companyId = payload.companyId as string | undefined;
    if (!companyId) {
      return reply.status(401).send({ error: "Invalid session" });
    }
    req.company = {
      id: companyId,
      name: (payload.name as string) || "",
    };
  } catch {
    return reply.status(401).send({ error: "Invalid session" });
  }
}
