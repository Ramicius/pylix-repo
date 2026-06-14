export interface ICompany {
  _id: string;
  name: string;
  email: string;
  logo?: string;
  allowedOrigins?: string[];
  status: "active" | "suspended";
  firstTimeLogIn?: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface ICoin {
  _id: string;
  companyId: string;
  name: string;
  symbol: string;
  chain?: "solana";
  network?: "devnet" | "mainnet-beta";
  decimals: number;
  maxSupply?: string | null;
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
  performance?: string[] | null;
  createdAt?: string;
  updatedAt?: string;
}

export interface ITransaction {
  _id: string;
  CompanyId: string;
  CoinId: string | ICoin;
  userWallet: string;
  amount: string;
  signature: string;
  idempotencyKey: string;
  createdAt?: string;
  updatedAt?: string;
}
