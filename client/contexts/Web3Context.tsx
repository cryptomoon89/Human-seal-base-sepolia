import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";
import { web3Service } from "../lib/web3";

interface Web3ContextType {
  isConnected: boolean;
  address: string | null;
  balance: string;
  utilityTokenBalance: string;
  isVerified: boolean;
  isLoading: boolean;
  error: string | null;
  connect: () => Promise<void>;
  disconnect: () => void;
  verifyHuman: (proof: string) => Promise<void>;
  requestUtilityTokens: () => Promise<void>;
  emergencyFreeze: () => Promise<void>;
  refreshBalances: () => Promise<void>;
}

const Web3Context = createContext<Web3ContextType | undefined>(undefined);

export function useWeb3() {
  const context = useContext(Web3Context);
  if (context === undefined) {
    throw new Error("useWeb3 must be used within a Web3Provider");
  }
  return context;
}

interface Web3ProviderProps {
  children: ReactNode;
}

export function Web3Provider({ children }: Web3ProviderProps) {
  const [isConnected, setIsConnected] = useState(false);
  const [address, setAddress] = useState<string | null>(null);
  const [balance, setBalance] = useState("0");
  const [utilityTokenBalance, setUtilityTokenBalance] = useState("0");
  const [isVerified, setIsVerified] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const connect = async () => {
    try {
      setIsLoading(true);
      setError(null);

      const walletAddress = await web3Service.connect();
      setAddress(walletAddress);
      setIsConnected(true);

      // Load user data
      await refreshBalances();
      await checkVerificationStatus(walletAddress);
    } catch (err: any) {
      setError(err.message);
      console.error("Connection error:", err);
    } finally {
      setIsLoading(false);
    }
  };

  const disconnect = () => {
    web3Service.disconnect();
    setIsConnected(false);
    setAddress(null);
    setBalance("0");
    setUtilityTokenBalance("0");
    setIsVerified(false);
    setError(null);
  };

  const verifyHuman = async (proof: string) => {
    try {
      setIsLoading(true);
      setError(null);

      await web3Service.verifyHuman(proof);
      if (address) {
        await checkVerificationStatus(address);
      }
    } catch (err: any) {
      setError(err.message);
      console.error("Verification error:", err);
    } finally {
      setIsLoading(false);
    }
  };

  const requestUtilityTokens = async () => {
    try {
      setIsLoading(true);
      setError(null);

      await web3Service.requestUtilityTokens();
      await refreshBalances();
    } catch (err: any) {
      setError(err.message);
      console.error("Utility token request error:", err);
    } finally {
      setIsLoading(false);
    }
  };

  const emergencyFreeze = async () => {
    try {
      setIsLoading(true);
      setError(null);

      await web3Service.emergencyFreeze();
    } catch (err: any) {
      setError(err.message);
      console.error("Emergency freeze error:", err);
    } finally {
      setIsLoading(false);
    }
  };

  const refreshBalances = async () => {
    if (!address) return;

    try {
      const [ethBalance, tokenBalance] = await Promise.all([
        web3Service.getBalance(address),
        web3Service.getUtilityTokenBalance(address).catch(() => "0"), // Fallback if token not deployed
      ]);

      setBalance(ethBalance);
      setUtilityTokenBalance(tokenBalance);
    } catch (err) {
      console.error("Error refreshing balances:", err);
    }
  };

  const checkVerificationStatus = async (walletAddress: string) => {
    try {
      const verified = await web3Service.isVerified(walletAddress);
      setIsVerified(verified);
    } catch (err) {
      console.error("Error checking verification status:", err);
      // Set to false if contract not deployed yet
      setIsVerified(false);
    }
  };

  // Check if already connected on page load
  useEffect(() => {
    const checkConnection = async () => {
      if (
        typeof window.ethereum !== "undefined" &&
        window.ethereum.selectedAddress
      ) {
        try {
          const accounts = await window.ethereum.request({
            method: "eth_accounts",
          });
          if (accounts.length > 0) {
            setAddress(accounts[0]);
            setIsConnected(true);
            await refreshBalances();
            await checkVerificationStatus(accounts[0]);
          }
        } catch (err) {
          console.error("Error checking existing connection:", err);
        }
      }
    };

    checkConnection();
  }, []);

  // Listen for account changes
  useEffect(() => {
    if (typeof window.ethereum !== "undefined") {
      const handleAccountsChanged = (accounts: string[]) => {
        if (accounts.length === 0) {
          disconnect();
        } else if (accounts[0] !== address) {
          setAddress(accounts[0]);
          refreshBalances();
          checkVerificationStatus(accounts[0]);
        }
      };

      const handleChainChanged = () => {
        // Reload the page when chain changes to ensure proper network state
        window.location.reload();
      };

      window.ethereum.on("accountsChanged", handleAccountsChanged);
      window.ethereum.on("chainChanged", handleChainChanged);

      return () => {
        if (window.ethereum.removeListener) {
          window.ethereum.removeListener(
            "accountsChanged",
            handleAccountsChanged,
          );
          window.ethereum.removeListener("chainChanged", handleChainChanged);
        }
      };
    }
  }, [address]);

  const value: Web3ContextType = {
    isConnected,
    address,
    balance,
    utilityTokenBalance,
    isVerified,
    isLoading,
    error,
    connect,
    disconnect,
    verifyHuman,
    requestUtilityTokens,
    emergencyFreeze,
    refreshBalances,
  };

  return <Web3Context.Provider value={value}>{children}</Web3Context.Provider>;
}
