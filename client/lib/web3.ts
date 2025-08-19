import { ethers } from "ethers";

// Base Sepolia network configuration
export const BASE_SEPOLIA_CHAIN_ID = 84532;
export const BASE_SEPOLIA_RPC_URL = "https://sepolia.base.org";

export const BASE_SEPOLIA_NETWORK = {
  chainId: "0x14a34", // 84532 in hex
  chainName: "Base Sepolia",
  nativeCurrency: {
    name: "Ethereum",
    symbol: "ETH",
    decimals: 18,
  },
  rpcUrls: [BASE_SEPOLIA_RPC_URL],
  blockExplorerUrls: ["https://sepolia-explorer.base.org"],
};

// Smart contract addresses (will be deployed)
export const CONTRACT_ADDRESSES = {
  HUMAN_SEAL_VERIFIER: "0x0000000000000000000000000000000000000000", // To be deployed
  ANTI_DRAIN_VAULT: "0x0000000000000000000000000000000000000000", // To be deployed
  RECOVERY_MANAGER: "0x0000000000000000000000000000000000000000", // To be deployed
  UTILITY_TOKEN: "0x0000000000000000000000000000000000000000", // To be deployed
};

// ABI definitions for smart contracts
export const HUMAN_SEAL_VERIFIER_ABI = [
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
    inputs: [{ internalType: "address", name: "wallet", type: "address" }],
    name: "isVerified",
    outputs: [{ internalType: "bool", name: "", type: "bool" }],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [{ internalType: "address", name: "to", type: "address" }],
    name: "mintVerificationNFT",
    outputs: [],
    stateMutability: "nonpayable",
    type: "function",
  },
];

export const ANTI_DRAIN_VAULT_ABI = [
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
  {
    inputs: [],
    name: "isFrozen",
    outputs: [{ internalType: "bool", name: "", type: "bool" }],
    stateMutability: "view",
    type: "function",
  },
];

export const UTILITY_TOKEN_ABI = [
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
    inputs: [{ internalType: "address", name: "account", type: "address" }],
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
];

export class Web3Service {
  private provider: ethers.BrowserProvider | null = null;
  private signer: ethers.JsonRpcSigner | null = null;

  async connect(): Promise<string> {
    if (typeof window.ethereum === "undefined") {
      throw new Error("MetaMask is not installed");
    }

    // Request account access
    const accounts = await window.ethereum.request({
      method: "eth_requestAccounts",
    });

    if (accounts.length === 0) {
      throw new Error("No accounts found");
    }

    // Initialize provider and signer
    this.provider = new ethers.BrowserProvider(window.ethereum);
    this.signer = await this.provider.getSigner();

    // Switch to Base Sepolia if not already connected
    await this.switchToBaseSepolia();

    return accounts[0];
  }

  async switchToBaseSepolia(): Promise<void> {
    if (!window.ethereum) {
      throw new Error("MetaMask is not installed");
    }

    try {
      // Try to switch to Base Sepolia
      await window.ethereum.request({
        method: "wallet_switchEthereumChain",
        params: [{ chainId: BASE_SEPOLIA_NETWORK.chainId }],
      });
    } catch (switchError: any) {
      // If the chain hasn't been added to MetaMask, add it
      if (switchError.code === 4902) {
        await window.ethereum.request({
          method: "wallet_addEthereumChain",
          params: [BASE_SEPOLIA_NETWORK],
        });
      } else {
        throw switchError;
      }
    }
  }

  async getBalance(address: string): Promise<string> {
    if (!this.provider) {
      throw new Error("Not connected to wallet");
    }

    const balance = await this.provider.getBalance(address);
    return ethers.formatEther(balance);
  }

  async getUtilityTokenBalance(address: string): Promise<string> {
    if (!this.provider) {
      throw new Error("Not connected to wallet");
    }

    const contract = new ethers.Contract(
      CONTRACT_ADDRESSES.UTILITY_TOKEN,
      UTILITY_TOKEN_ABI,
      this.provider,
    );

    const balance = await contract.balanceOf(address);
    return ethers.formatEther(balance);
  }

  async verifyHuman(proof: string): Promise<boolean> {
    if (!this.signer) {
      throw new Error("Not connected to wallet");
    }

    const contract = new ethers.Contract(
      CONTRACT_ADDRESSES.HUMAN_SEAL_VERIFIER,
      HUMAN_SEAL_VERIFIER_ABI,
      this.signer,
    );

    const tx = await contract.verifyHuman(
      await this.signer.getAddress(),
      proof,
    );
    await tx.wait();
    return true;
  }

  async isVerified(address: string): Promise<boolean> {
    if (!this.provider) {
      throw new Error("Not connected to wallet");
    }

    const contract = new ethers.Contract(
      CONTRACT_ADDRESSES.HUMAN_SEAL_VERIFIER,
      HUMAN_SEAL_VERIFIER_ABI,
      this.provider,
    );

    return await contract.isVerified(address);
  }

  async emergencyFreeze(): Promise<void> {
    if (!this.signer) {
      throw new Error("Not connected to wallet");
    }

    const contract = new ethers.Contract(
      CONTRACT_ADDRESSES.ANTI_DRAIN_VAULT,
      ANTI_DRAIN_VAULT_ABI,
      this.signer,
    );

    const tx = await contract.emergencyFreeze();
    await tx.wait();
  }

  async requestUtilityTokens(): Promise<void> {
    if (!this.signer) {
      throw new Error("Not connected to wallet");
    }

    const contract = new ethers.Contract(
      CONTRACT_ADDRESSES.UTILITY_TOKEN,
      UTILITY_TOKEN_ABI,
      this.signer,
    );

    const tx = await contract.faucet();
    await tx.wait();
  }

  disconnect(): void {
    this.provider = null;
    this.signer = null;
  }

  isConnected(): boolean {
    return this.provider !== null && this.signer !== null;
  }
}

export const web3Service = new Web3Service();

// Extend Window interface for TypeScript
declare global {
  interface Window {
    ethereum?: any;
  }
}
