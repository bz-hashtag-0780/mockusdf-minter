import { http, createConfig } from 'wagmi';
import { defineChain } from 'viem';
import { injected } from 'wagmi/connectors';

// Define Flow EVM Testnet chain
export const flowTestnet = defineChain({
	id: 545,
	name: 'Flow EVM Testnet',
	nativeCurrency: {
		decimals: 18,
		name: 'Flow',
		symbol: 'FLOW',
	},
	rpcUrls: {
		default: {
			http: ['https://testnet.evm.nodes.onflow.org'],
		},
	},
	blockExplorers: {
		default: {
			name: 'Flow EVM Testnet Explorer',
			url: 'https://evm-testnet.flowscan.io',
		},
	},
	testnet: true,
});

// Create wagmi config
export const config = createConfig({
	chains: [flowTestnet],
	connectors: [injected({ target: 'metaMask' })],
	transports: {
		[flowTestnet.id]: http(),
	},
});


