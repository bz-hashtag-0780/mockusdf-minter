import { WagmiProvider } from 'wagmi';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { config } from './wagmi.config';
import MintToken from './components/MintToken';

const queryClient = new QueryClient();

function App() {
	return (
		<WagmiProvider config={config}>
			<QueryClientProvider client={queryClient}>
				<div className="min-h-screen bg-gradient-to-br from-purple-600 via-purple-700 to-indigo-800">
					<div className="container mx-auto px-4 py-12">
						<div className="max-w-2xl mx-auto">
							<h1 className="text-4xl font-bold text-white text-center mb-2">
								🪙 Mock Token Minter
							</h1>
							<p className="text-purple-200 text-center mb-8">
								Flow EVM Testnet
							</p>

							<MintToken />
						</div>
					</div>
				</div>
			</QueryClientProvider>
		</WagmiProvider>
	);
}

export default App;


