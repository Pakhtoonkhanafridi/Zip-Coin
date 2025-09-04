# Full-Stack NFT Project

A complete full-stack NFT (Non-Fungible Token) application built with Solidity smart contracts and Next.js frontend. This project allows users to mint, view, and manage NFTs on the Ethereum blockchain.

## 🚀 Features

- **Smart Contract**: ERC-721 compliant NFT contract using OpenZeppelin
- **Modern Frontend**: Built with Next.js and Tailwind CSS
- **Wallet Integration**: MetaMask connection with network switching
- **NFT Minting**: Create and mint NFTs with metadata
- **NFT Gallery**: View your owned NFTs with rich metadata display
- **Testnet Ready**: Configured for Sepolia testnet deployment

## 🛠 Tech Stack

- **Smart Contracts**: Solidity, OpenZeppelin, Hardhat
- **Frontend**: Next.js, React, Tailwind CSS
- **Blockchain Integration**: ethers.js v6
- **Development**: Hardhat, Node.js

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18 or higher)
- **npm** or **yarn**
- **MetaMask** browser extension
- **Git**

You'll also need:
- An **Alchemy** or **Infura** account for Ethereum provider
- Some **Sepolia ETH** for testing (get from faucet)

## 🔧 Installation

1. **Clone and navigate to the project**:
   ```bash
   cd full_Stack_NFT
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Set up environment variables**:
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env` and add your values:
   ```env
   SEPOLIA_URL=https://eth-sepolia.g.alchemy.com/v2/YOUR_ALCHEMY_API_KEY
   PRIVATE_KEY=your_wallet_private_key_here
   NEXT_PUBLIC_CONTRACT_ADDRESS=your_deployed_contract_address_here
   NEXT_PUBLIC_NETWORK_ID=11155111
   ```

## 🚀 Quick Start

### 1. Compile Smart Contracts
```bash
npm run compile
```

### 2. Deploy to Local Network (Optional)
```bash
# Start local Hardhat node
npm run node

# In another terminal, deploy to local network
npm run deploy:local
```

### 3. Deploy to Sepolia Testnet
```bash
npm run deploy:sepolia
```

### 4. Start the Frontend
```bash
npm run dev
```

Visit `http://localhost:3000` to see your NFT marketplace!

## 📁 Project Structure

```
full_Stack_NFT/
├── contracts/           # Solidity smart contracts
│   └── MyNFT.sol       # Main NFT contract
├── scripts/            # Deployment scripts
│   └── deploy.js       # Contract deployment
├── pages/              # Next.js pages
│   ├── _app.js         # App wrapper
│   └── index.js        # Main page
├── components/         # React components
│   ├── WalletConnection.js
│   ├── MintNFT.js
│   └── NFTGallery.js
├── context/            # React context
│   └── Web3Context.js  # Web3 state management
├── styles/             # CSS styles
│   └── globals.css     # Global styles
└── hardhat.config.js   # Hardhat configuration
```

## 🔐 Smart Contract Features

The `MyNFT` contract includes:

- **ERC-721 Standard**: Full NFT functionality
- **Minting**: Create new NFTs with metadata URI
- **Ownership Tracking**: Track NFT creators and owners
- **Enumeration**: Get all NFTs owned by an address
- **URI Storage**: Store metadata URIs on-chain

### Key Functions:
- `mintNFT(address to, string memory uri)`: Mint new NFT
- `getTokensByOwner(address owner)`: Get all tokens owned by address
- `getTokenCreator(uint256 tokenId)`: Get original creator of token
- `getTotalSupply()`: Get total number of minted tokens

## 🎨 Frontend Features

### Wallet Connection
- Connect/disconnect MetaMask wallet
- Network detection and switching
- Account change handling

### NFT Minting
- Form-based NFT creation
- Image preview
- Metadata generation
- Transaction tracking

### NFT Gallery
- Display owned NFTs
- Rich metadata display
- Creator information
- Etherscan links

## 🌐 Deployment Guide

### Local Development
1. Start Hardhat node: `npm run node`
2. Deploy contract: `npm run deploy:local`
3. Update `.env` with local contract address
4. Start frontend: `npm run dev`

### Sepolia Testnet
1. Get Sepolia ETH from faucet
2. Add Alchemy/Infura URL to `.env`
3. Deploy: `npm run deploy:sepolia`
4. Update contract address in `.env`
5. Start frontend: `npm run dev`

## 🔧 Configuration

### Environment Variables
- `SEPOLIA_URL`: Ethereum node URL (Alchemy/Infura)
- `PRIVATE_KEY`: Deployer wallet private key
- `NEXT_PUBLIC_CONTRACT_ADDRESS`: Deployed contract address
- `NEXT_PUBLIC_NETWORK_ID`: Network chain ID (11155111 for Sepolia)

### Network Configuration
The project is configured for Sepolia testnet by default. To use other networks:

1. Update `hardhat.config.js`
2. Add network configuration
3. Update environment variables
4. Update frontend network checks

## 🧪 Testing

Run contract tests:
```bash
npm run test
```

## 📝 Usage Examples

### Minting an NFT
1. Connect your MetaMask wallet
2. Switch to Sepolia network
3. Fill in NFT details (name, description, image URL)
4. Click "Mint NFT"
5. Confirm transaction in MetaMask

### Viewing NFTs
1. Click "My NFTs" tab
2. View your collection
3. Click Etherscan links for transaction details

## 🔍 Troubleshooting

### Common Issues

**"Contract not available"**
- Ensure contract is deployed
- Check contract address in `.env`
- Verify network connection

**"Wrong Network"**
- Switch to Sepolia in MetaMask
- Check network ID configuration

**"Transaction Failed"**
- Ensure sufficient ETH for gas
- Check contract interaction parameters
- Verify wallet connection

### Getting Testnet ETH
- [Sepolia Faucet](https://sepoliafaucet.com/)
- [Alchemy Sepolia Faucet](https://sepoliafaucet.com/)

## 🛡 Security Considerations

- Never commit private keys to version control
- Use environment variables for sensitive data
- Test thoroughly on testnets before mainnet
- Consider using a hardware wallet for mainnet deployments
- Implement proper access controls for production

## 🚀 Future Enhancements

- IPFS integration for decentralized metadata storage
- Marketplace functionality (buying/selling)
- Batch minting capabilities
- Advanced metadata attributes
- Mobile-responsive improvements
- Gas optimization features

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🤝 Contributing

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📞 Support

If you have any questions or run into issues:

1. Check the troubleshooting section
2. Review the Hardhat and Next.js documentation
3. Open an issue on GitHub

---

**Happy NFT Building! 🎨✨**
