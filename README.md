# Mock Token Minter - Flow EVM Testnet

A modern Web3 application built with **React**, **TypeScript**, **Vite**, **Wagmi**, and **Viem** to mint tokens on Flow EVM Testnet.

## 🚀 Tech Stack

-   **Frontend Framework:** React 18 + TypeScript
-   **Build Tool:** Vite
-   **Web3 Library:** Wagmi v2 + Viem
-   **Styling:** Tailwind CSS
-   **State Management:** TanStack Query

## 📦 Installation

```bash
npm install
```

## 🏃 Running the App

```bash
npm run dev
```

Then open [http://localhost:5173](http://localhost:5173) in your browser.

## 🔧 Build for Production

```bash
npm run build
npm run preview
```

## 🌐 Network Configuration

-   **Network Name:** Flow EVM Testnet
-   **Chain ID:** 545
-   **RPC URL:** https://testnet.evm.nodes.onflow.org
-   **Block Explorer:** https://evm-testnet.flowscan.io
-   **Currency:** FLOW

## 📝 Contract Details

-   **Address:** `0xDbA7B7b6b72FC9F898F724071258a0f798d77434`
-   **Function:** `mint(address to, uint256 amount)`

## ✨ Features

-   ✅ Modern Web3 stack with Wagmi & Viem
-   ✅ TypeScript for type safety
-   ✅ Automatic network detection and switching
-   ✅ Real-time transaction status tracking
-   ✅ Beautiful UI with Tailwind CSS
-   ✅ Comprehensive error handling
-   ✅ MetaMask integration
-   ✅ Transaction confirmation tracking
-   ✅ Direct block explorer links

## 📖 Usage

1. **Install MetaMask** browser extension if you haven't already
2. **Click "Connect MetaMask"** to connect your wallet
3. **Switch to Flow EVM Testnet** if prompted
4. **Enter recipient address** (or use your own)
5. **Enter amount** to mint
6. **Click "Mint Tokens"** and confirm in MetaMask
7. **Wait for confirmation** - you'll see real-time status updates

## 🛠️ Project Structure

```
mockusdf/
├── src/
│   ├── components/
│   │   └── MintToken.tsx      # Main minting component
│   ├── wagmi.config.ts        # Wagmi configuration with Flow Testnet
│   ├── App.tsx                # Root component with providers
│   ├── main.tsx               # Application entry point
│   └── index.css              # Global styles with Tailwind
├── index.html                 # HTML template
├── vite.config.ts             # Vite configuration
├── tailwind.config.js         # Tailwind CSS configuration
├── tsconfig.json              # TypeScript configuration
└── package.json               # Dependencies and scripts
```

## 🔗 Links

-   [Wagmi Documentation](https://wagmi.sh/)
-   [Viem Documentation](https://viem.sh/)
-   [Flow EVM Documentation](https://developers.flow.com/)
-   [Flow Testnet Explorer](https://evm-testnet.flowscan.io)

## 📄 License

MIT


