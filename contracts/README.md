# Smart Contracts

This directory contains the Solidity smart contracts for the NFT project.

## MyNFT.sol

The main NFT contract implementing ERC-721 standard with additional features:

### Features
- **ERC-721 Compliant**: Standard NFT functionality
- **URI Storage**: On-chain metadata URI storage
- **Creator Tracking**: Records original minter of each token
- **Enumeration**: Helper functions to query tokens by owner
- **Access Control**: Owner-based permissions

### Functions

#### Public Functions
- `mintNFT(address to, string memory uri)` - Mint new NFT to specified address
- `getTotalSupply()` - Get total number of minted tokens
- `getTokensByOwner(address owner)` - Get array of token IDs owned by address
- `getTokenCreator(uint256 tokenId)` - Get original creator of token

#### Inherited Functions
- Standard ERC-721 functions (transfer, approve, etc.)
- OpenZeppelin security features

### Events
- `NFTMinted(uint256 indexed tokenId, address indexed creator, string tokenURI)`

### Usage Example

```solidity
// Deploy contract
MyNFT nft = new MyNFT(msg.sender);

// Mint NFT
uint256 tokenId = nft.mintNFT(
    0x1234567890123456789012345678901234567890,
    "https://example.com/metadata.json"
);

// Query tokens
uint256[] memory tokens = nft.getTokensByOwner(msg.sender);
```
