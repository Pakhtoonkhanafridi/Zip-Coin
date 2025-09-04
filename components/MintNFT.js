import { useState } from 'react';
import { useWeb3 } from '../context/Web3Context';

export default function MintNFT() {
  const { contract, account, isCorrectNetwork } = useWeb3();
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    image: '',
    recipient: '',
  });
  const [isLoading, setIsLoading] = useState(false);
  const [txHash, setTxHash] = useState('');
  const [error, setError] = useState('');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const createMetadata = () => {
    return {
      name: formData.name,
      description: formData.description,
      image: formData.image,
      attributes: [
        {
          trait_type: "Creator",
          value: account
        },
        {
          trait_type: "Created",
          value: new Date().toISOString()
        }
      ]
    };
  };

  const handleMint = async (e) => {
    e.preventDefault();
    
    if (!contract || !isCorrectNetwork) {
      setError('Please connect to the correct network');
      return;
    }

    if (!formData.name || !formData.description || !formData.image) {
      setError('Please fill in all required fields');
      return;
    }

    setIsLoading(true);
    setError('');
    setTxHash('');

    try {
      // Create metadata JSON
      const metadata = createMetadata();
      
      // For this example, we'll use a simple JSON string as the token URI
      // In production, you'd upload this to IPFS
      const tokenURI = `data:application/json;base64,${btoa(JSON.stringify(metadata))}`;
      
      const recipient = formData.recipient || account;
      
      // Call the contract's mintNFT function
      const transaction = await contract.mintNFT(recipient, tokenURI);
      
      setTxHash(transaction.hash);
      
      // Wait for transaction confirmation
      const receipt = await transaction.wait();
      
      // Reset form
      setFormData({
        name: '',
        description: '',
        image: '',
        recipient: '',
      });
      
      alert('NFT minted successfully!');
      
    } catch (err) {
      console.error('Minting error:', err);
      setError(err.reason || err.message || 'Failed to mint NFT');
    } finally {
      setIsLoading(false);
    }
  };

  if (!contract) {
    return (
      <div className="text-center py-8">
        <p className="text-gray-600">Contract not available. Please check your connection.</p>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
        🎨 Mint Your NFT
      </h2>
      
      <form onSubmit={handleMint} className="space-y-6">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
            NFT Name *
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleInputChange}
            className="input-field"
            placeholder="Enter NFT name"
            required
          />
        </div>

        <div>
          <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
            Description *
          </label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleInputChange}
            rows={4}
            className="input-field resize-none"
            placeholder="Describe your NFT"
            required
          />
        </div>

        <div>
          <label htmlFor="image" className="block text-sm font-medium text-gray-700 mb-2">
            Image URL *
          </label>
          <input
            type="url"
            id="image"
            name="image"
            value={formData.image}
            onChange={handleInputChange}
            className="input-field"
            placeholder="https://example.com/image.jpg"
            required
          />
          {formData.image && (
            <div className="mt-3">
              <img
                src={formData.image}
                alt="NFT Preview"
                className="w-32 h-32 object-cover rounded-lg border-2 border-gray-200"
                onError={(e) => {
                  e.target.style.display = 'none';
                }}
              />
            </div>
          )}
        </div>

        <div>
          <label htmlFor="recipient" className="block text-sm font-medium text-gray-700 mb-2">
            Recipient Address (optional)
          </label>
          <input
            type="text"
            id="recipient"
            name="recipient"
            value={formData.recipient}
            onChange={handleInputChange}
            className="input-field"
            placeholder={`Leave empty to mint to yourself (${account?.slice(0, 10)}...)`}
          />
          <p className="text-xs text-gray-500 mt-1">
            Leave empty to mint to your connected wallet
          </p>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <p className="text-red-800 text-sm">{error}</p>
          </div>
        )}

        {txHash && (
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <p className="text-blue-800 text-sm">
              Transaction submitted: 
              <a
                href={`https://sepolia.etherscan.io/tx/${txHash}`}
                target="_blank"
                rel="noopener noreferrer"
                className="ml-1 underline hover:text-blue-600"
              >
                View on Etherscan
              </a>
            </p>
          </div>
        )}

        <button
          type="submit"
          disabled={isLoading || !isCorrectNetwork}
          className="w-full btn-primary py-3 text-lg flex items-center justify-center space-x-2"
        >
          {isLoading ? (
            <>
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
              <span>Minting...</span>
            </>
          ) : (
            <>
              <span>✨</span>
              <span>Mint NFT</span>
            </>
          )}
        </button>
      </form>

      <div className="mt-8 p-4 bg-gray-50 rounded-lg">
        <h3 className="font-medium text-gray-800 mb-2">💡 Tips:</h3>
        <ul className="text-sm text-gray-600 space-y-1">
          <li>• Use high-quality images for better NFTs</li>
          <li>• Consider uploading images to IPFS for decentralized storage</li>
          <li>• Make sure you're on Sepolia testnet</li>
          <li>• Keep some ETH for gas fees</li>
        </ul>
      </div>
    </div>
  );
}
