import { useState, useEffect } from 'react';
import { useWeb3 } from '../context/Web3Context';

export default function NFTGallery() {
  const { contract, account, isCorrectNetwork } = useWeb3();
  const [nfts, setNfts] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const loadNFTs = async () => {
    if (!contract || !account || !isCorrectNetwork) return;

    setIsLoading(true);
    setError('');

    try {
      // Get token IDs owned by the current account
      const tokenIds = await contract.getTokensByOwner(account);
      
      // Fetch metadata for each token
      const nftPromises = tokenIds.map(async (tokenId) => {
        try {
          const tokenURI = await contract.tokenURI(tokenId);
          const creator = await contract.getTokenCreator(tokenId);
          
          let metadata = {};
          
          // Parse metadata based on URI format
          if (tokenURI.startsWith('data:application/json;base64,')) {
            const base64Data = tokenURI.replace('data:application/json;base64,', '');
            metadata = JSON.parse(atob(base64Data));
          } else if (tokenURI.startsWith('http')) {
            // For HTTP URLs, you'd fetch the metadata
            const response = await fetch(tokenURI);
            metadata = await response.json();
          } else {
            // Handle other URI formats
            metadata = { name: `NFT #${tokenId}`, description: 'No metadata available' };
          }

          return {
            tokenId: tokenId.toString(),
            creator,
            metadata,
            tokenURI
          };
        } catch (err) {
          console.error(`Error loading NFT ${tokenId}:`, err);
          return {
            tokenId: tokenId.toString(),
            creator: 'Unknown',
            metadata: { name: `NFT #${tokenId}`, description: 'Error loading metadata' },
            tokenURI: ''
          };
        }
      });

      const loadedNFTs = await Promise.all(nftPromises);
      setNfts(loadedNFTs);

    } catch (err) {
      console.error('Error loading NFTs:', err);
      setError('Failed to load NFTs');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadNFTs();
  }, [contract, account, isCorrectNetwork]);

  const formatAddress = (address) => {
    if (!address) return '';
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  if (!contract) {
    return (
      <div className="text-center py-8">
        <p className="text-gray-600">Contract not available. Please check your connection.</p>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="text-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500 mx-auto mb-4"></div>
        <p className="text-gray-600">Loading your NFTs...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-8">
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 max-w-md mx-auto">
          <p className="text-red-800">{error}</p>
          <button
            onClick={loadNFTs}
            className="btn-primary mt-3"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  if (nfts.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-6xl mb-4">🖼️</div>
        <h3 className="text-xl font-semibold text-gray-800 mb-2">No NFTs Found</h3>
        <p className="text-gray-600 mb-6">
          You don't own any NFTs yet. Start by minting your first NFT!
        </p>
        <button
          onClick={loadNFTs}
          className="btn-secondary"
        >
          Refresh
        </button>
      </div>
    );
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">
          🖼️ Your NFT Collection ({nfts.length})
        </h2>
        <button
          onClick={loadNFTs}
          className="btn-secondary flex items-center space-x-2"
        >
          <span>🔄</span>
          <span>Refresh</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {nfts.map((nft) => (
          <div key={nft.tokenId} className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100 hover:shadow-xl transition-shadow">
            {/* NFT Image */}
            <div className="aspect-square bg-gray-100 relative">
              {nft.metadata.image ? (
                <img
                  src={nft.metadata.image}
                  alt={nft.metadata.name || `NFT #${nft.tokenId}`}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgdmlld0JveD0iMCAwIDIwMCAyMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIiBmaWxsPSIjRjNGNEY2Ii8+CjxwYXRoIGQ9Ik0xMDAgMTAwTDEwMCA2MEwxNDAgMTAwTDEwMCAxNDBMNjAgMTAwTDEwMCA2MFoiIGZpbGw9IiM5Q0EzQUYiLz4KPC9zdmc+';
                  }}
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-gray-400">
                  <div className="text-center">
                    <div className="text-4xl mb-2">🖼️</div>
                    <p className="text-sm">No Image</p>
                  </div>
                </div>
              )}
              
              {/* Token ID Badge */}
              <div className="absolute top-2 left-2 bg-black bg-opacity-75 text-white px-2 py-1 rounded text-xs font-mono">
                #{nft.tokenId}
              </div>
            </div>

            {/* NFT Details */}
            <div className="p-4">
              <h3 className="font-semibold text-lg text-gray-800 mb-2 truncate">
                {nft.metadata.name || `NFT #${nft.tokenId}`}
              </h3>
              
              {nft.metadata.description && (
                <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                  {nft.metadata.description}
                </p>
              )}

              <div className="space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-gray-500">Creator:</span>
                  <span className="font-mono text-gray-700">
                    {nft.creator === account ? 'You' : formatAddress(nft.creator)}
                  </span>
                </div>
                
                {nft.metadata.attributes && nft.metadata.attributes.length > 0 && (
                  <div className="pt-2 border-t border-gray-100">
                    <p className="text-xs text-gray-500 mb-1">Attributes:</p>
                    <div className="flex flex-wrap gap-1">
                      {nft.metadata.attributes.slice(0, 3).map((attr, index) => (
                        <span
                          key={index}
                          className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs"
                        >
                          {attr.trait_type}: {attr.value}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* View on Etherscan */}
              <div className="mt-4 pt-3 border-t border-gray-100">
                <a
                  href={`https://sepolia.etherscan.io/token/${process.env.NEXT_PUBLIC_CONTRACT_ADDRESS}?a=${nft.tokenId}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary-500 hover:text-primary-600 text-xs flex items-center space-x-1"
                >
                  <span>🔗</span>
                  <span>View on Etherscan</span>
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
