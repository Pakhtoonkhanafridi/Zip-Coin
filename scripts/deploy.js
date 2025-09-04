const { ethers } = require("hardhat");

async function main() {
  console.log("Starting deployment...");

  // Get the deployer account
  const [deployer] = await ethers.getSigners();
  console.log("Deploying contracts with the account:", deployer.address);
  console.log("Account balance:", (await ethers.provider.getBalance(deployer.address)).toString());

  // Deploy the contract
  const MyNFT = await ethers.getContractFactory("MyNFT");
  const myNFT = await MyNFT.deploy(deployer.address);
  
  await myNFT.waitForDeployment();
  
  const contractAddress = await myNFT.getAddress();
  console.log("MyNFT deployed to:", contractAddress);
  
  // Save the contract address and ABI for frontend use
  const fs = require('fs');
  const contractsDir = __dirname + "/../frontend/contracts";
  
  if (!fs.existsSync(contractsDir)) {
    fs.mkdirSync(contractsDir, { recursive: true });
  }
  
  fs.writeFileSync(
    contractsDir + "/contract-address.json",
    JSON.stringify({ MyNFT: contractAddress }, undefined, 2)
  );
  
  const MyNFTArtifact = await hre.artifacts.readArtifact("MyNFT");
  
  fs.writeFileSync(
    contractsDir + "/MyNFT.json",
    JSON.stringify(MyNFTArtifact, null, 2)
  );
  
  console.log("Contract address and ABI saved to frontend/contracts/");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
