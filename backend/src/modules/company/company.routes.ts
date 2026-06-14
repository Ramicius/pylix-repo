import { FastifyInstance } from "fastify";
import { z } from "zod";
import { env } from "../../config/env";
import { createCompanyAndKey } from "./company.service";

export async function companyRoutes(app: FastifyInstance) {

  // Create Company Endpoint
  app.post("/v1/companies/create", async (req, reply) => {
    const adminSecret = req.headers["x-admin-secret"];
    if (adminSecret !== env.ADMIN_SECRET) {
      return reply.status(403).send({ error: "Forbidden" });
    }

    const Body = z.object({
      name: z.string().min(2),
      email: z.email(),
      password: z.string().min(12),
      allowedOrigins: z.array(z.url()).optional()
    });

    const parsed = Body.safeParse(req.body);
    if (!parsed.success) {
      return reply.status(400).send({ error: "Invalid body", details: parsed.error.flatten() });
    }

    console.log("Creating company:", parsed.data.name, parsed.data.email);

    // Get comapany and api key from service
    const { company, apiKey } = await createCompanyAndKey(parsed.data);

    // Return company info and api key
    return reply.status(201).send({
      company: { id: company._id, name: company.name, email: company.email },
      apiKey
    });
  });
}