import { FastifyRequest, FastifyReply } from "fastify";
import { findCompanyByApiKey } from "../modules/company/company.service";

declare module "fastify" {
  interface FastifyRequest {
    company?: { id: string; name: string; allowedOrigins?: string[] };
  }
}

export async function verifyApiKey(req: FastifyRequest, reply: FastifyReply) {
  const rawKey = req.headers["x-api-key"];
  if (!rawKey || typeof rawKey !== "string") {
    return reply.status(401).send({ error: "Missing x-api-key" });
  }

  const company = await findCompanyByApiKey(rawKey);
  if (!company) {
    return reply.status(401).send({ error: "Invalid API key" });
  }

  req.company = { id: String(company._id), name: company.name, allowedOrigins: company.allowedOrigins };

  const origin = req.headers.origin as string | undefined;
  if (origin && req.company.allowedOrigins && req.company.allowedOrigins.length > 0) {
    if (!req.company.allowedOrigins.includes(origin)) {
      return reply.status(403).send({ error: "Origin not allowed for this company" });
    }
  }

  req.log.info({ companyId: req.company.id }, "api key auth ok");
}

export async function verifyUserApiKey(req: FastifyRequest, reply: FastifyReply) {
  const rawKey = req.headers["x-api-key"];
  if (!rawKey || typeof rawKey !== "string") {
    return reply.status(401).send({ error: "Missing x-api-key" });
  }

  const company = await findCompanyByApiKey(rawKey);
  if (!company) {
    return reply.status(401).send({ error: "Invalid API key" });
  }

  req.company = { id: String(company._id), name: company.name, allowedOrigins: company.allowedOrigins };

  const origin = req.headers.origin as string | undefined;
  if (origin && req.company.allowedOrigins && req.company.allowedOrigins.length > 0) {
    if (!req.company.allowedOrigins.includes(origin)) {
      return reply.status(403).send({ error: "Origin not allowed for this company" });
    }
  }

  req.log.info({ companyId: req.company.id }, "api key auth ok");
}
