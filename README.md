# 🪙 Pylix — Cryptocurrency Management Platform for Game Developers

Pylix is a web platform that helps **game companies launch and manage fixed-supply coins** for their games and **integrate token rewards** into gameplay through secure API calls.

Example: A company creates a coin, manages it from the Pylix dashboard, and rewards players automatically when they complete in-game tasks.

---

## 🌟 What Pylix Solves

Traditional in-game rewards usually have no value outside the game. Pylix enables developers to create blockchain-based tokens and distribute them as rewards, without requiring game teams to handle low-level blockchain operations directly.

Pylix acts as middleware:
**Game Server → Pylix API (API Key) → Blockchain Ops → Transaction/Response**

---

## ✅ Key Features

### Platform Dashboard (Frontend)
- Create new fixed-supply coins (name, symbol, initial supply)
- View coin details (supply, coin ID, etc.)
- View transaction history and transaction details
- Analytics (charts + performance insights)
- Documentation section (Endpoints + Transactions examples)
- API Key rotation
- Settings (account settings + coin settings)
- Transfer coin ownership / authority management

### Backend Services
- Validates requests via API keys (game integrations) or session JWT (dashboard)
- Connects to Solana RPC and builds blockchain transactions
- Uses internal components (Mint Creator, ATA Ensurer, Minting) and a platform signer
- Persists companies, coins, and transaction records in MongoDB (single source of truth)

---

## 🧱 Tech Stack

- Frontend: **Next.js**, **TypeScript**, **Tailwind CSS**
- Backend: **Fastify** (TypeScript)
- Database: **MongoDB**
- Auth: **NextAuth** (credentials) + **API keys** (game integrations)
- Blockchain: **Solana** (solana/web3.js, spl-token)
- UI/Other: chart.js, radix-ui, mongoose (backend only)

---

## ⚙️ Environment Setup

Copy the example env files and fill in secrets **before** starting either service.

### Backend (`backend/.env`)

Copy from `backend/.env.example`:

| Variable | Description |
|---|---|
| `MONGODB_URI` | MongoDB connection string |
| `NEXTAUTH_SECRET` | Must match frontend — verifies dashboard JWTs |
| `ADMIN_SECRET` | Server-only — create companies via `/v1/companies/create` |
| `PLATFORM_SIGNER_SECRET` | Solana platform keypair (base58 or JSON array) |
| `SOLANA_RPC_URL` | Solana RPC endpoint (devnet or mainnet) |
| `RECIPIENT_ADDRESS` | Default wallet for treasury/recipient on coin creation |
| `ALLOWED_ORIGINS` | CORS origins in production (comma-separated) |

### Frontend (`frontend/.env.local`)

Copy from `frontend/.env.example`:

| Variable | Description |
|---|---|
| `NEXTAUTH_SECRET` | Must match backend |
| `API_URL` | Backend URL for server actions (e.g. `http://localhost:4000`) |

### Create your first company (server-only)

```bash
curl -X POST http://localhost:4000/v1/companies/create \
  -H "Content-Type: application/json" \
  -H "x-admin-secret: YOUR_ADMIN_SECRET" \
  -d '{"name":"My Studio","email":"you@example.com","password":"your-secure-password"}'
```

Save the returned `apiKey` — it is shown once and stored hashed in the database.

---

## 📁 Project Structure

~~~text
.
├── frontend/   # Next.js dashboard UI
├── backend/    # Fastify API + Solana minting/transactions + MongoDB
└── demo/       # Demo project for testing
~~~

---

## 🚀 How to Run

You will run **backend** and **frontend** in **two separate terminals**.

### 1) Start Backend

#### macOS / Linux
~~~bash
cd backend
npm install
npm run dev
~~~

#### Windows (PowerShell / CMD)
~~~bat
cd backend
npm install
npm run dev
~~~

---

### 2) Start Frontend (new terminal)

#### macOS / Linux
~~~bash
cd frontend
npm install
npm run dev
~~~

#### Windows (PowerShell / CMD)
~~~bat
cd frontend
npm install
npm run dev
~~~

---

## 🔑 API Integration (Game Reward Flow)

High-level flow for rewarding a player:

1. Game developer logs into Pylix and creates a coin
2. Developer uses the Documentation page to find:
   - Required endpoints
   - Example transaction request formats
3. Game backend sends an authenticated request (API Key) to trigger a reward/transfer
4. Pylix validates:
   - Wallet address correctness
   - Token availability / supply constraints
5. If valid, the transaction is processed and recorded

---

## 🧪 Testing & Integration

To test locally:
- Open the project in VS Code
- Run the frontend with **npm install** then **npm run dev**
- Run the backend with **npm install** then **npm run dev**
- Use the platform UI to create coins, view analytics, and inspect transactions

---

## ⚠️ Current Limitations / Notes

- Due to regulatory requirements, Pylix is currently focused on minting/managing coins within the platform environment, and external wallet transfers may be limited depending on your deployment/compliance mode.
- Planned enhancements include importing existing coins, adding payment processing (e.g., Stripe) for supply increases, and supporting broader transfer/liquidation capabilities.

---

## 🛣️ Future Enhancements

- Import existing/owned coins into the platform
- Payment processor integration for increasing supply (e.g., Stripe)
- Expanded support for compliant transfers to external wallets
- Advanced analytics + multi-chain support (future phase)