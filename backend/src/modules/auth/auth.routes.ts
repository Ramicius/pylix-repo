import { FastifyInstance } from "fastify";
import { z } from "zod";
import { loginCompany } from "../company/company.service";

export async function authRoutes(app: FastifyInstance) {
  app.post("/v1/auth/login", async (req, reply) => {
    const Body = z.object({
      email: z.string().email(),
      password: z.string().min(1),
    });

    const parsed = Body.safeParse(req.body);
    if (!parsed.success) {
      return reply.status(400).send({ error: "Invalid body", details: parsed.error.flatten() });
    }

    const company = await loginCompany(parsed.data.email, parsed.data.password);
    if (!company) {
      return reply.status(401).send({ error: "Invalid credentials" });
    }

    return reply.send(company);
  });
}
