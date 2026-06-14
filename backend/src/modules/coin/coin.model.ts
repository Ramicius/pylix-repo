import { Schema, models, model, Document, Model } from "mongoose";

// Define the ICoin interface
export interface ICoin extends Document {
  _id: string;
  companyId: string;
  name: string;
  symbol: string;
  chain: "solana";
  network: "devnet" | "mainnet-beta";
  decimals: number;
  maxSupply: string | null;
  initialSupply: string;
  currentSupply: string;
  mintAddress: string | null;
  metadataUri: string | null;
  treasuryPubkey: string | null;
  authorities: {
    mint: string | null;
    freeze: string | null;
  };
  status: "draft" | "active" | "locked" | "archived";
  performance : string[] | null;
  createdAt: Date;
  updatedAt: Date;
}

// Define the Coin schema
const CoinSchema = new Schema({
  companyId: { type: Schema.Types.ObjectId, required: true, index: true, ref: "Company" },

  name: { type: String, required: true },
  symbol: { type: String, required: true, index: true },

  chain: { type: String, enum: ["solana"], default: "solana" },
  network: { type: String, enum: ["devnet", "mainnet-beta"], default: "devnet" },

  decimals: { type: Number, default: 9, min: 0, max: 18 },
  maxSupply: { type: String, default: null },
  initialSupply: { type: String, default: "0" },
  currentSupply: { type: String, default: "0" },

  mintAddress: { type: String, default: null },
  metadataUri: { type: String, default: null },
  treasuryPubkey: { type: String, default: null },
  authorities: {
    mint: { type: String, default: null },
    freeze: { type: String, default: null },
  },

  status: { type: String, enum: ["draft", "active", "locked", "archived"], default: "draft" },
  performance: { type: [String], default: null },
  createdAt: { type: Date, default: () => new Date() },
  updatedAt: { type: Date, default: () => new Date() },
});

// Pre-save hook to update the updatedAt field
CoinSchema.pre("save", function (next) {
  (this as any).updatedAt = new Date();
  next();
});

// Create and export the Coin model
const Coin = models.Coin as Model<ICoin> || model('Coin', CoinSchema);

export default Coin;