import { useState } from 'react';
import {
	useAccount,
	useConnect,
	useDisconnect,
	useWriteContract,
	useWaitForTransactionReceipt,
} from 'wagmi';
import { parseEther, isAddress } from 'viem';
import { flowTestnet } from '../wagmi.config';

const CONTRACT_ADDRESS = '0xDbA7B7b6b72FC9F898F724071258a0f798d77434' as const;

const CONTRACT_ABI = [
	{
		name: 'mint',
		type: 'function',
		stateMutability: 'nonpayable',
		inputs: [
			{ name: 'to', type: 'address' },
			{ name: 'amount', type: 'uint256' },
		],
		outputs: [],
	},
] as const;

export default function MintToken() {
	const [recipient, setRecipient] = useState('');
	const [amount, setAmount] = useState('');
	const [error, setError] = useState('');

	const { address, isConnected, chain } = useAccount();
	const { connect, connectors } = useConnect();
	const { disconnect } = useDisconnect();
	const {
		writeContract,
		data: hash,
		isPending,
		error: writeError,
	} = useWriteContract();
	const { isLoading: isConfirming, isSuccess } = useWaitForTransactionReceipt(
		{
			hash,
		}
	);

	const handleMint = async (e: React.FormEvent) => {
		e.preventDefault();
		setError('');

		// Validation
		if (!recipient) {
			setError('Please enter a recipient address');
			return;
		}

		if (!isAddress(recipient)) {
			setError('Invalid recipient address');
			return;
		}

		if (!amount || parseFloat(amount) <= 0) {
			setError('Please enter a valid amount');
			return;
		}

		try {
			await writeContract({
				address: CONTRACT_ADDRESS,
				abi: CONTRACT_ABI,
				functionName: 'mint',
				args: [recipient as `0x${string}`, parseEther(amount)],
			});
		} catch (err) {
			console.error('Mint error:', err);
			setError(
				err instanceof Error ? err.message : 'Failed to mint tokens'
			);
		}
	};

	const useMyAddress = () => {
		if (address) {
			setRecipient(address);
		}
	};

	const isWrongNetwork = isConnected && chain?.id !== flowTestnet.id;

	return (
		<div className="bg-slate-800 rounded-2xl shadow-2xl p-8">
			{/* Network Info */}
			<div className="bg-slate-900 rounded-lg p-4 mb-6 space-y-2">
				<div className="flex justify-between text-sm">
					<span className="text-slate-400">Network:</span>
					<span className="text-white font-semibold">
						Flow EVM Testnet
					</span>
				</div>
				<div className="flex justify-between text-sm">
					<span className="text-slate-400">Chain ID:</span>
					<span className="text-white font-semibold">545</span>
				</div>
				<div className="flex justify-between text-sm">
					<span className="text-slate-400">Contract:</span>
					<span className="text-purple-300 font-mono text-xs break-all">
						{CONTRACT_ADDRESS}
					</span>
				</div>
			</div>

			{/* Connection Section */}
			{!isConnected ? (
				<div className="text-center">
					<button
						onClick={() => connect({ connector: connectors[0] })}
						className="w-full bg-gradient-to-r from-purple-500 to-indigo-600 text-white font-semibold py-3 px-6 rounded-lg hover:from-purple-600 hover:to-indigo-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
					>
						Connect MetaMask
					</button>
				</div>
			) : (
				<>
					{/* Connected Account */}
					<div className="bg-slate-900 rounded-lg p-4 mb-6 flex justify-between items-center">
						<span className="text-slate-400 text-sm">
							Connected:
						</span>
						<div className="flex items-center gap-3">
							<span className="text-white font-mono text-sm">
								{address?.slice(0, 6)}...{address?.slice(-4)}
							</span>
							<button
								onClick={() => disconnect()}
								className="text-red-400 hover:text-red-300 text-sm underline"
							>
								Disconnect
							</button>
						</div>
					</div>

					{/* Wrong Network Warning */}
					{isWrongNetwork && (
						<div className="bg-yellow-900/30 border border-yellow-600 rounded-lg p-4 mb-6">
							<p className="text-yellow-300 text-sm">
								⚠️ Please switch to Flow EVM Testnet in your
								wallet
							</p>
						</div>
					)}

					{/* Mint Form */}
					<form onSubmit={handleMint} className="space-y-6">
						<div>
							<label className="block text-slate-300 text-sm font-medium mb-2">
								Recipient Address
							</label>
							<input
								type="text"
								value={recipient}
								onChange={(e) => setRecipient(e.target.value)}
								placeholder="0x..."
								className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
							/>
							<button
								type="button"
								onClick={useMyAddress}
								className="mt-2 text-purple-400 hover:text-purple-300 text-sm underline"
							>
								Use my address
							</button>
						</div>

						<div>
							<label className="block text-slate-300 text-sm font-medium mb-2">
								Amount (in tokens)
							</label>
							<input
								type="number"
								value={amount}
								onChange={(e) => setAmount(e.target.value)}
								placeholder="100"
								step="any"
								className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
							/>
							<p className="mt-1 text-slate-400 text-xs">
								Enter the amount in whole tokens (e.g., 100 =
								100 tokens)
							</p>
						</div>

						<button
							type="submit"
							disabled={
								isPending || isConfirming || isWrongNetwork
							}
							className="w-full bg-gradient-to-r from-purple-500 to-indigo-600 text-white font-semibold py-3 px-6 rounded-lg hover:from-purple-600 hover:to-indigo-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
						>
							{isPending
								? 'Confirming...'
								: isConfirming
								? 'Minting...'
								: 'Mint Tokens'}
						</button>
					</form>

					{/* Status Messages */}
					{error && (
						<div className="mt-4 bg-red-900/30 border border-red-600 rounded-lg p-4">
							<p className="text-red-300 text-sm">{error}</p>
						</div>
					)}

					{writeError && (
						<div className="mt-4 bg-red-900/30 border border-red-600 rounded-lg p-4">
							<p className="text-red-300 text-sm">
								{writeError.message.includes('User rejected')
									? 'Transaction rejected by user'
									: writeError.message}
							</p>
						</div>
					)}

					{hash && (
						<div className="mt-4 bg-slate-900 rounded-lg p-4">
							<div className="flex justify-between items-center">
								<span className="text-slate-400 text-sm">
									Transaction:
								</span>
								<a
									href={`https://evm-testnet.flowscan.io/tx/${hash}`}
									target="_blank"
									rel="noopener noreferrer"
									className="text-purple-400 hover:text-purple-300 text-sm font-mono underline"
								>
									{hash.slice(0, 10)}...{hash.slice(-8)}
								</a>
							</div>
						</div>
					)}

					{isSuccess && (
						<div className="mt-4 bg-green-900/30 border border-green-600 rounded-lg p-4">
							<p className="text-green-300 text-sm">
								✓ Successfully minted {amount} tokens!
							</p>
						</div>
					)}
				</>
			)}

			{/* Footer */}
			<div className="mt-6 text-center">
				<a
					href="https://evm-testnet.flowscan.io"
					target="_blank"
					rel="noopener noreferrer"
					className="text-slate-400 hover:text-purple-400 text-sm transition-colors"
				>
					View on Block Explorer →
				</a>
			</div>
		</div>
	);
}


