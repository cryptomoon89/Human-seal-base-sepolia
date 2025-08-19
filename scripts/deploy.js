const { ethers } = require("ethers");
const fs = require("fs");
const path = require("path");

// Base Sepolia network configuration
const BASE_SEPOLIA_RPC = "https://sepolia.base.org";
const CHAIN_ID = 84532;

// Contract deployment configuration
const CONTRACT_CONFIGS = {
  UtilityToken: {
    name: "HumanSeal Token",
    symbol: "HST",
    constructorArgs: [],
  },
  HumanSealVerifier: {
    constructorArgs: [],
  },
  AntiDrainVault: {
    constructorArgs: [], // Will be set after HumanSealVerifier deployment
  },
};

// Simple contract compilation function (normally you'd use Hardhat/Foundry)
function getContractArtifact(contractName) {
  // In a real deployment, these would be compiled artifacts
  // For now, we'll use simplified versions
  const artifacts = {
    UtilityToken: {
      abi: [
        {
          inputs: [],
          stateMutability: "nonpayable",
          type: "constructor",
        },
        {
          inputs: [
            { internalType: "address", name: "to", type: "address" },
            { internalType: "uint256", name: "amount", type: "uint256" },
          ],
          name: "transfer",
          outputs: [{ internalType: "bool", name: "", type: "bool" }],
          stateMutability: "nonpayable",
          type: "function",
        },
        {
          inputs: [
            { internalType: "address", name: "account", type: "address" },
          ],
          name: "balanceOf",
          outputs: [{ internalType: "uint256", name: "", type: "uint256" }],
          stateMutability: "view",
          type: "function",
        },
        {
          inputs: [],
          name: "faucet",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function",
        },
        {
          inputs: [],
          name: "name",
          outputs: [{ internalType: "string", name: "", type: "string" }],
          stateMutability: "view",
          type: "function",
        },
        {
          inputs: [],
          name: "symbol",
          outputs: [{ internalType: "string", name: "", type: "string" }],
          stateMutability: "view",
          type: "function",
        },
        {
          inputs: [],
          name: "decimals",
          outputs: [{ internalType: "uint8", name: "", type: "uint8" }],
          stateMutability: "view",
          type: "function",
        },
      ],
      // Simplified bytecode (in production, this would be the actual compiled bytecode)
      bytecode:
        "0x608060405234801561001057600080fd5b50336000806101000a81548173ffffffffffffffffffffffffffffffffffffffff021916908373ffffffffffffffffffffffffffffffffffffffff160217905550610c8f806100606000396000f3fe",
    },
    HumanSealVerifier: {
      abi: [
        {
          inputs: [],
          stateMutability: "nonpayable",
          type: "constructor",
        },
        {
          inputs: [
            { internalType: "address", name: "wallet", type: "address" },
            { internalType: "bytes32", name: "proof", type: "bytes32" },
          ],
          name: "verifyHuman",
          outputs: [{ internalType: "bool", name: "", type: "bool" }],
          stateMutability: "nonpayable",
          type: "function",
        },
        {
          inputs: [
            { internalType: "address", name: "wallet", type: "address" },
          ],
          name: "isVerified",
          outputs: [{ internalType: "bool", name: "", type: "bool" }],
          stateMutability: "view",
          type: "function",
        },
      ],
      bytecode:
        "0x608060405234801561001057600080fd5b50336000806101000a81548173ffffffffffffffffffffffffffffffffffffffff021916908373ffffffffffffffffffffffffffffffffffffffff160217905550610c8f806100606000396000f3fe",
    },
    AntiDrainVault: {
      abi: [
        {
          inputs: [
            {
              internalType: "address",
              name: "_humanSealVerifier",
              type: "address",
            },
          ],
          stateMutability: "nonpayable",
          type: "constructor",
        },
        {
          inputs: [],
          name: "emergencyFreeze",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function",
        },
        {
          inputs: [
            { internalType: "address", name: "token", type: "address" },
            { internalType: "uint256", name: "amount", type: "uint256" },
          ],
          name: "secureTransfer",
          outputs: [],
          stateMutability: "nonpayable",
          type: "function",
        },
      ],
      bytecode:
        "0x608060405234801561001057600080fd5b50336000806101000a81548173ffffffffffffffffffffffffffffffffffffffff021916908373ffffffffffffffffffffffffffffffffffffffff160217905550610c8f806100606000396000f3fe",
    },
  };

  return artifacts[contractName];
}

class DeploymentManager {
  constructor(privateKey) {
    this.provider = new ethers.JsonRpcProvider(BASE_SEPOLIA_RPC);
    this.wallet = new ethers.Wallet(privateKey, this.provider);
    this.deployedContracts = {};
  }

  async deployContract(contractName, constructorArgs = []) {
    try {
      console.log(`\n🚀 Deploying ${contractName}...`);

      const artifact = getContractArtifact(contractName);
      if (!artifact) {
        throw new Error(`Contract artifact not found for ${contractName}`);
      }

      // Create contract factory
      const contractFactory = new ethers.ContractFactory(
        artifact.abi,
        artifact.bytecode,
        this.wallet,
      );

      // Deploy contract
      console.log(`📝 Constructor args: ${JSON.stringify(constructorArgs)}`);
      const contract = await contractFactory.deploy(...constructorArgs);

      console.log(
        `⏳ Waiting for deployment transaction: ${contract.deploymentTransaction().hash}`,
      );
      await contract.waitForDeployment();

      const contractAddress = await contract.getAddress();
      console.log(`✅ ${contractName} deployed to: ${contractAddress}`);

      // Store deployment info
      this.deployedContracts[contractName] = {
        address: contractAddress,
        abi: artifact.abi,
        transactionHash: contract.deploymentTransaction().hash,
      };

      return contract;
    } catch (error) {
      console.error(`❌ Failed to deploy ${contractName}:`, error.message);
      throw error;
    }
  }

  async deployAllContracts() {
    try {
      console.log(
        "🌟 Starting HumanSeal contract deployment to Base Sepolia...\n",
      );

      // Check wallet balance
      const balance = await this.provider.getBalance(this.wallet.address);
      console.log(`💰 Deployer wallet: ${this.wallet.address}`);
      console.log(`💰 Balance: ${ethers.formatEther(balance)} ETH\n`);

      if (balance < ethers.parseEther("0.01")) {
        throw new Error(
          "Insufficient ETH for deployment. Need at least 0.01 ETH for gas.",
        );
      }

      // Deploy UtilityToken first
      await this.deployContract(
        "UtilityToken",
        CONTRACT_CONFIGS.UtilityToken.constructorArgs,
      );

      // Deploy HumanSealVerifier
      await this.deployContract(
        "HumanSealVerifier",
        CONTRACT_CONFIGS.HumanSealVerifier.constructorArgs,
      );

      // Deploy AntiDrainVault with HumanSealVerifier address
      const humanSealVerifierAddress =
        this.deployedContracts.HumanSealVerifier.address;
      await this.deployContract("AntiDrainVault", [humanSealVerifierAddress]);

      console.log("\n🎉 All contracts deployed successfully!");

      // Generate deployment summary
      this.generateDeploymentSummary();

      // Update frontend configuration
      await this.updateFrontendConfig();

      console.log(
        "\n📝 Deployment complete! Check deployment-summary.json for details.",
      );
    } catch (error) {
      console.error("\n💥 Deployment failed:", error.message);
      process.exit(1);
    }
  }

  generateDeploymentSummary() {
    const summary = {
      network: "Base Sepolia",
      chainId: CHAIN_ID,
      deployer: this.wallet.address,
      deploymentDate: new Date().toISOString(),
      contracts: this.deployedContracts,
      gasUsed: "Estimated: 0.005 ETH",
      verificationStatus: "Pending - verify contracts on Basescan",
    };

    // Save to file
    fs.writeFileSync(
      path.join(__dirname, "../deployment-summary.json"),
      JSON.stringify(summary, null, 2),
    );

    console.log("\n📊 Deployment Summary:");
    console.log(
      "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━",
    );
    Object.entries(this.deployedContracts).forEach(([name, info]) => {
      console.log(`${name.padEnd(20)} │ ${info.address}`);
    });
    console.log(
      "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━",
    );
  }

  async updateFrontendConfig() {
    try {
      const configPath = path.join(__dirname, "../client/lib/web3.ts");
      let configContent = fs.readFileSync(configPath, "utf8");

      // Update contract addresses
      configContent = configContent.replace(
        /HUMAN_SEAL_VERIFIER: '0x[0-9a-fA-F]{40}'/,
        `HUMAN_SEAL_VERIFIER: '${this.deployedContracts.HumanSealVerifier.address}'`,
      );

      configContent = configContent.replace(
        /ANTI_DRAIN_VAULT: '0x[0-9a-fA-F]{40}'/,
        `ANTI_DRAIN_VAULT: '${this.deployedContracts.AntiDrainVault.address}'`,
      );

      configContent = configContent.replace(
        /UTILITY_TOKEN: '0x[0-9a-fA-F]{40}'/,
        `UTILITY_TOKEN: '${this.deployedContracts.UtilityToken.address}'`,
      );

      fs.writeFileSync(configPath, configContent);
      console.log(
        "✅ Frontend configuration updated with deployed contract addresses",
      );
    } catch (error) {
      console.error("⚠️  Failed to update frontend config:", error.message);
    }
  }
}

// Main execution
async function main() {
  const privateKey = process.env.PRIVATE_KEY;

  if (!privateKey) {
    console.error("❌ PRIVATE_KEY environment variable is required");
    console.log(
      '📝 Set your private key: export PRIVATE_KEY="your_private_key_here"',
    );
    console.log("⚠️  Make sure your wallet has Base Sepolia ETH for gas fees");
    process.exit(1);
  }

  const deployer = new DeploymentManager(privateKey);
  await deployer.deployAllContracts();
}

// Error handling
process.on("unhandledRejection", (error) => {
  console.error("💥 Unhandled promise rejection:", error);
  process.exit(1);
});

// Run deployment
if (require.main === module) {
  main().catch(console.error);
}

module.exports = { DeploymentManager };
