import { useWeb3 } from '../context/Web3Context';

export default function WalletConnection() {
  const {
    account,
    isConnected,
    isConnecting,
    connectWallet,
    disconnectWallet,
    switchToSepolia,
    isCorrectNetwork,
    chainId,
  } = useWeb3();

  const formatAddress = (address) => {
    if (!address) return '';
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  if (!isConnected) {
    return (
      <div className="flex justify-center">
        <button
          onClick={connectWallet}
          disabled={isConnecting}
          className="btn-primary flex items-center space-x-2 text-lg px-8 py-3"
        >
          {isConnecting ? (
            <>
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
              <span>Connecting...</span>
            </>
          ) : (
            <>
              <span>🦊</span>
              <span>Connect Wallet</span>
            </>
          )}
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center space-y-4">
      <div className="bg-white rounded-lg shadow-md p-4 flex items-center space-x-4">
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 bg-green-500 rounded-full"></div>
          <span className="text-sm text-gray-600">Connected:</span>
          <span className="font-mono text-sm font-medium">
            {formatAddress(account)}
          </span>
        </div>
        <button
          onClick={disconnectWallet}
          className="btn-secondary text-sm"
        >
          Disconnect
        </button>
      </div>

      {!isCorrectNetwork && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 max-w-md">
          <div className="flex items-center space-x-2 mb-2">
            <span className="text-yellow-600">⚠️</span>
            <span className="font-medium text-yellow-800">Wrong Network</span>
          </div>
          <p className="text-sm text-yellow-700 mb-3">
            Please switch to Sepolia testnet to use this application.
          </p>
          <button
            onClick={switchToSepolia}
            className="btn-primary text-sm"
          >
            Switch to Sepolia
          </button>
        </div>
      )}
    </div>
  );
}
