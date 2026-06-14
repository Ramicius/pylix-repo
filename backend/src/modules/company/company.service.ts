import argon2 from "argon2";
import { v4 as uuidv4 } from "uuid";
import bcrypt from "bcryptjs";
import Company from "./company.model";
import { Types } from "mongoose";

export async function createCompanyAndKey(input: { name: string; email: string; password: string; allowedOrigins?: string[] }) {

  // Generate API key and hash it
  const apiKey = `pylix_${uuidv4().replace(/-/g, "")}`;
  const apiKeyHash = await argon2.hash(apiKey);

  // Hash the company password
  const passwordHash = await bcrypt.hash(input.password, 12);

  console.log("Starting company creation for:", input.name, input.email);

  // Create the company in the database
  const company = await Company.create({
    name: input.name,
    email: input.email.toLowerCase(),
    passwordHash,
    apiKeyHash,
    logo: "",
    status: "active",
    allowedOrigins: input.allowedOrigins ?? [],
  });

  console.log("Created company:", company.name, company.email);

  return { company, apiKey: apiKey };
}

// Find company by API key
export async function findCompanyByApiKey(rawKey: string) {
  const companies = await Company.find({ status: "active" }).select(["_id", "apiKeyHash", "allowedOrigins", "name"]).lean();
  for (const c of companies) {
    const ok = await argon2.verify(c.apiKeyHash, rawKey);
    if (ok) return c;
  }
  return null;
}

// Rotate company API key
export async function rotateCompanyApiKey(companyId: string) {
  const rawKey = `pylix_${uuidv4().replace(/-/g, "")}`;
  const apiKeyHash = await argon2.hash(rawKey);

  const updated = await Company.findByIdAndUpdate(
    new Types.ObjectId(companyId),
    { $set: { apiKeyHash } },
    { new: true }
  ).lean();

  if (!updated) throw new Error("Company not found");
  return { apiKey: rawKey };
}

// Verify company by ID and API key
export async function verifyCompanyWithIdAndApiKey(companyId: string, rawKey: string) {
  const company = await Company.findById(new Types.ObjectId(companyId)).select(["_id", "apiKeyHash", "name"]).lean();
  if (!company) return null;
  const isValid = await argon2.verify(company.apiKeyHash, rawKey);
  if (!isValid) return null;
  return company;
}

export async function loginCompany(email: string, password: string) {
  const company = await Company.findOne({ email: email.toLowerCase(), status: "active" }).lean();
  if (!company) return null;

  const valid = await bcrypt.compare(password, company.passwordHash);
  if (!valid) return null;

  return {
    id: String(company._id),
    email: company.email,
    name: company.name,
    logo: company.logo || "",
    firstTimeLogIn: company.firstTimeLogIn ?? false,
  };
}

export async function getCompanyById(companyId: string) {
  const company = await Company.findById(companyId).select("-passwordHash -apiKeyHash").lean();
  return company;
}

export async function updateCompanyPassword(email: string, passwordHash: string) {
  return Company.findOneAndUpdate(
    { email: email.toLowerCase() },
    { passwordHash, firstTimeLogIn: false },
    { new: true }
  )
    .select("-passwordHash -apiKeyHash")
    .lean();
}

export async function updateCompanyDetails(
  email: string,
  data: { name?: string; email?: string; logo?: string; passwordHash?: string }
) {
  return Company.findOneAndUpdate({ email: email.toLowerCase() }, { $set: data }, { new: true })
    .select("-passwordHash -apiKeyHash")
    .lean();
}