# AlphaBot - BSC Trading & Monitoring dApp

Automated Trading & Token Monitoring for Binance Smart Chain with B402 gasless payments.

## Features

- **Launch Snipe Engine**: Automated buy orders for new token launches
- **Automated Strategies**: Limit orders, stop-loss, take-profit, grid trading, DCA
- **Token Discovery**: Real-time monitoring of new BEP20 tokens
- **Security Analytics**: Anti-rug pull protection and contract analysis
- **Gasless Payments**: Zero gas fees via B402 on BSC

## Tech Stack

- Next.js 15+ with App Router
- React 19
- RainbowKit for wallet connection
- Wagmi v2 + Viem v2 + Ethers v6
- B402 gasless payments
- Tailwind CSS
- TypeScript

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Run development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000)

## B402 Gasless Payments

This dApp uses B402 for gasless payments on BSC. Users pay ZERO gas fees - the facilitator covers all transaction costs.

Service fees are paid in USD1 stablecoin via B402's gasless payment system.

## BSC Integration

- Chain ID: 56 (BSC Mainnet)
- RPC: https://bsc-dataseed1.binance.org
- Token Standard: BEP20
- DEX: PancakeSwap V2

## License

MIT
