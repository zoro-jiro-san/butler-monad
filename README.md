# Butler Monad Treasury

Autonomous AI agent treasury management system on Monad blockchain.

## Features

- 🏦 **Treasury Management** - Deposit, withdraw, and allocate funds
- 🤖 **Agent Wallets** - Spending limits and daily allowances
- 🔗 **Circle Integration** - Developer-controlled wallets
- 🌉 **CCTP Bridge** - Cross-chain USDC transfers
- 🚀 **NadFun** - Token launchpad integration (optional)

## Quick Start

```bash
# Clone and install dependencies
git clone https://github.com/user/butler-monad.git
cd butler-monad
forge install

# Copy environment variables
cp .env.example .env
# Edit .env with your values

# Build
forge build

# Test
forge test

# Deploy to testnet
forge script script/Deploy.s.sol --rpc-url monad_testnet --broadcast
```

## Project Structure

```
butler-monad/
├── src/                    # Solidity contracts
│   ├── Treasury.sol        # Main treasury contract
│   ├── AgentWallet.sol     # Agent wallet with limits
│   └── USDCVault.sol       # ERC4626 vault
├── script/                 # Deployment scripts
│   └── Deploy.s.sol
├── test/                   # Solidity tests
├── sdk/                    # TypeScript SDK
│   ├── src/
│   │   ├── MonadTreasury.ts
│   │   ├── CircleWallet.ts
│   │   └── CCTPBridge.ts
│   └── tests/
├── deployments/            # Deployment records
├── docs/                   # Documentation
└── foundry.toml
```

## Contracts

| Contract | Description |
|----------|-------------|
| Treasury.sol | Main treasury with role-based access |
| AgentWallet.sol | Wallet with spending limits |
| USDCVault.sol | ERC4626 yield vault |

## Testnet Deployment

- **Network:** Monad Testnet (Chain ID: 10143)
- **RPC:** https://testnet-rpc.monad.xyz
- **Explorer:** https://testnet.monadexplorer.com

## Environment Variables

See `.env.example` for all required variables.

## Development

```bash
# Build contracts
forge build

# Run tests
forge test -vvv

# Gas report
forge test --gas-report

# Coverage
forge coverage
```

## License

MIT

---

Built for Monad Hackathon 2026 🚀
