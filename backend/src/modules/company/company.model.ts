import { Schema, Document, Model, models, model } from "mongoose";

// Define the ICoin interface
export interface ICompany extends Document {
  _id: string;
  name: string;
  email: string,
  passwordHash: string;
  logo?: string;
  apiKeyHash: string;
  allowedOrigins: string[];
  firstTimeLogIn?: boolean;
  status: "active" | "suspended";
  createdAt: Date;
  updatedAt: Date;
}

// Define the Company schema
const CompanySchema = new Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true, index: true },
  passwordHash: { type: String, required: true },
  logo: { type: String, default: "" },
  apiKeyHash: { type: String, required: true },
  allowedOrigins: { type: [String], default: [] },
  firstTimeLogIn: { type: Boolean, default: true },

  status: { type: String, enum: ["active", "suspended"], default: "active" },
  createdAt: { type: Date, default: () => new Date() },
  updatedAt: { type: Date, default: () => new Date() },
});

CompanySchema.pre("save", function (next) {
  (this as any).updatedAt = new Date();
  next();
});

const Company = models.Company as Model<ICompany> || model('Company', CompanySchema);

export default Company;