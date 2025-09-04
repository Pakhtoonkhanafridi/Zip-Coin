import { useState, useEffect } from 'react';
import Head from 'next/head';
import { useWeb3 } from '../context/Web3Context';
import WalletConnection from '../components/WalletConnection';
import MintNFT from '../components/MintNFT';
import NFTGallery from '../components/NFTGallery';

export default function Home() {
  const { isConnected, account } = useWeb3();
  const [activeTab, setActiveTab] = useState('mint');

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <Head>
        <title>Full-Stack NFT Project</title>
        <meta name="description" content="Mint and view NFTs on Ethereum" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <main className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            🎨 NFT Marketplace
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Create, mint, and explore unique NFTs on the Ethereum blockchain. 
            Connect your wallet to get started!
          </p>
        </div>

        {/* Wallet Connection */}
        <div className="mb-8">
          <WalletConnection />
        </div>

        {/* Main Content */}
        {isConnected ? (
          <div className="max-w-6xl mx-auto">
            {/* Navigation Tabs */}
            <div className="flex justify-center mb-8">
              <div className="bg-white rounded-lg p-1 shadow-lg">
                <button
                  onClick={() => setActiveTab('mint')}
                  className={`px-6 py-2 rounded-md font-medium transition-colors ${
                    activeTab === 'mint'
                      ? 'bg-primary-500 text-white'
                      : 'text-gray-600 hover:text-gray-800'
                  }`}
                >
                  Mint NFT
                </button>
                <button
                  onClick={() => setActiveTab('gallery')}
                  className={`px-6 py-2 rounded-md font-medium transition-colors ${
                    activeTab === 'gallery'
                      ? 'bg-primary-500 text-white'
                      : 'text-gray-600 hover:text-gray-800'
                  }`}
                >
                  My NFTs
                </button>
              </div>
            </div>

            {/* Tab Content */}
            <div className="bg-white rounded-xl shadow-lg p-8">
              {activeTab === 'mint' && <MintNFT />}
              {activeTab === 'gallery' && <NFTGallery />}
            </div>
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="card max-w-md mx-auto">
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">
                Welcome to NFT Marketplace
              </h2>
              <p className="text-gray-600 mb-6">
                Connect your wallet to start minting and viewing NFTs
              </p>
              <div className="text-6xl mb-4">🔗</div>
            </div>
          </div>
        )}

        {/* Footer */}
        <footer className="text-center mt-16 py-8 border-t border-gray-200">
          <p className="text-gray-500">
            Built with Next.js, Solidity, and ethers.js
          </p>
        </footer>
      </main>
    </div>
  );
}
