import React, { useState } from "react";
import {
  Shield,
  FileText,
  Code,
  BookOpen,
  Users,
  Zap,
  Lock,
  RefreshCw,
  ExternalLink,
  Copy,
  CheckCircle,
} from "lucide-react";
import { Button } from "../components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "../components/ui/tabs";
import { Alert, AlertDescription } from "../components/ui/alert";
import { Link } from "react-router-dom";
import VerificationBadge from "../components/VerificationBadge";

export default function Docs() {
  const [copiedCode, setCopiedCode] = useState("");

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedCode(id);
    setTimeout(() => setCopiedCode(""), 2000);
  };

  const contractAddresses = {
    HumanSealVerifier: "0x742d35Cc6C4165C3e3C1c65497FcF3d2Ae7Ea123",
    AntiDrainVault: "0x891fB54E6C7b0F3b43bE7a8f4a3e2e8D5c6F7A89",
    UtilityToken: "0x123aB4Cd5E6f7A8b9C0d1E2F3a4B5c6D7e8F9012",
  };

  const codeExamples = {
    verification: `// Human Verification Example
import { web3Service } from './lib/web3';

async function verifyHuman() {
  try {
    // Connect wallet
    await web3Service.connect();
    
    // Check if already verified
    const isVerified = await web3Service.isVerified(address);
    if (isVerified) {
      console.log('Already verified!');
      return;
    }
    
    // Generate verification proof (simplified)
    const proof = generateZKProof(biometricData, captchaResult);
    
    // Submit verification
    await web3Service.verifyHuman(proof);
    console.log('Verification successful!');
    
  } catch (error) {
    console.error('Verification failed:', error);
  }
}`,
    protection: `// Anti-Drain Protection Setup
import { web3Service } from './lib/web3';

async function setupProtection() {
  try {
    // Ensure user is verified
    const verified = await web3Service.isVerified(address);
    if (!verified) {
      throw new Error('Must be verified human');
    }
    
    // Create secure vault
    const vaultAddress = await web3Service.createVault();
    console.log('Vault created:', vaultAddress);
    
    // Enable protection features
    await web3Service.enableProtection({
      approvalScanning: true,
      transactionDelay: 300, // 5 minutes
      dailyLimit: ethers.parseEther('1000')
    });
    
    console.log('Protection activated!');
    
  } catch (error) {
    console.error('Protection setup failed:', error);
  }
}`,
    recovery: `// Emergency Recovery Process
import { web3Service } from './lib/web3';

async function emergencyRecovery() {
  try {
    // Detect compromise
    const threat = await web3Service.analyzeThreat(address);
    if (threat.riskLevel === 'high') {
      
      // Emergency freeze
      await web3Service.emergencyFreeze();
      console.log('Wallet frozen!');
      
      // Biometric re-verification
      const biometricProof = await captureBiometric();
      await web3Service.verifyIdentity(biometricProof);
      
      // Recover assets
      const recoverableAssets = await web3Service.scanRecoverableAssets();
      await web3Service.recoverAssets(recoverableAssets, newWalletAddress);
      
      console.log('Recovery complete!');
    }
    
  } catch (error) {
    console.error('Recovery failed:', error);
  }
}`,
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-accent/10">
      {/* Header */}
      <header className="border-b border-border/50 backdrop-blur-sm bg-background/80 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
                <Shield className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  HumanSeal
                </h1>
                <p className="text-xs text-muted-foreground">
                  Documentation & Resources
                </p>
              </div>
            </Link>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Documentation
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              Complete guides, API references, and technical documentation for
              HumanSeal
            </p>
            <div className="flex flex-wrap justify-center gap-2">
              <Badge variant="secondary">Base Sepolia</Badge>
              <Badge variant="secondary">ERC-721 Soulbound</Badge>
              <Badge variant="secondary">Zero-Knowledge</Badge>
              <Badge variant="secondary">Open Source</Badge>
            </div>
          </div>

          <Tabs defaultValue="overview" className="space-y-8">
            <TabsList className="grid w-full grid-cols-6">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="quickstart">Quick Start</TabsTrigger>
              <TabsTrigger value="verification">Verification</TabsTrigger>
              <TabsTrigger value="protection">Protection</TabsTrigger>
              <TabsTrigger value="recovery">Recovery</TabsTrigger>
              <TabsTrigger value="api">API Reference</TabsTrigger>
            </TabsList>

            {/* Overview Tab */}
            <TabsContent value="overview" className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Shield className="w-5 h-5" />
                      <span>What is HumanSeal?</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <p className="text-muted-foreground">
                      HumanSeal is a comprehensive Web3 security protocol that
                      provides human verification, anti-drain protection, and
                      emergency recovery for cryptocurrency wallets.
                    </p>
                    <div className="space-y-2">
                      <h4 className="font-semibold">Core Components:</h4>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        <li>• Human Verification System (HVS)</li>
                        <li>• Anti-Drain Smart Contract Layer (ADL)</li>
                        <li>• Recovery & Healing Protocol (RHP)</li>
                      </ul>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Users className="w-5 h-5" />
                      <span>Who Should Use HumanSeal?</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="space-y-3">
                      <div>
                        <h4 className="font-semibold">Individual Users</h4>
                        <p className="text-sm text-muted-foreground">
                          Protect personal wallets from drain attacks and prove
                          human authenticity
                        </p>
                      </div>
                      <div>
                        <h4 className="font-semibold">DApp Developers</h4>
                        <p className="text-sm text-muted-foreground">
                          Integrate human verification to prevent bot abuse
                        </p>
                      </div>
                      <div>
                        <h4 className="font-semibold">DeFi Protocols</h4>
                        <p className="text-sm text-muted-foreground">
                          Enhance security and combat sybil attacks
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>Architecture Overview</CardTitle>
                  <CardDescription>
                    Understanding the HumanSeal protocol architecture
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid md:grid-cols-3 gap-4">
                    <div className="p-4 border border-border/50 rounded-lg">
                      <CheckCircle className="w-6 h-6 text-green-500 mb-2" />
                      <h3 className="font-semibold mb-1">Verification Layer</h3>
                      <p className="text-sm text-muted-foreground">
                        Biometric + behavioral analysis to prove humanity
                      </p>
                    </div>
                    <div className="p-4 border border-border/50 rounded-lg">
                      <Shield className="w-6 h-6 text-blue-500 mb-2" />
                      <h3 className="font-semibold mb-1">Protection Layer</h3>
                      <p className="text-sm text-muted-foreground">
                        Smart contract vault with security monitoring
                      </p>
                    </div>
                    <div className="p-4 border border-border/50 rounded-lg">
                      <RefreshCw className="w-6 h-6 text-purple-500 mb-2" />
                      <h3 className="font-semibold mb-1">Recovery Layer</h3>
                      <p className="text-sm text-muted-foreground">
                        Emergency protocols for asset recovery
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Quick Start Tab */}
            <TabsContent value="quickstart" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Getting Started with HumanSeal</CardTitle>
                  <CardDescription>
                    Follow these steps to start protecting your wallet
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <div className="flex items-start space-x-4">
                      <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white font-bold">
                        1
                      </div>
                      <div>
                        <h3 className="font-semibold mb-2">
                          Connect Your Wallet
                        </h3>
                        <p className="text-muted-foreground mb-2">
                          Connect your MetaMask wallet to Base Sepolia testnet
                        </p>
                        <Button asChild size="sm">
                          <Link to="/">Connect Wallet</Link>
                        </Button>
                      </div>
                    </div>

                    <div className="flex items-start space-x-4">
                      <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white font-bold">
                        2
                      </div>
                      <div>
                        <h3 className="font-semibold mb-2">
                          Get Utility Tokens
                        </h3>
                        <p className="text-muted-foreground mb-2">
                          Request HST tokens from our faucet for transaction
                          fees
                        </p>
                        <div className="p-3 bg-muted/50 rounded-md">
                          <p className="text-sm font-mono">
                            Contract: {contractAddresses.UtilityToken}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-start space-x-4">
                      <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white font-bold">
                        3
                      </div>
                      <div>
                        <h3 className="font-semibold mb-2">
                          Complete Human Verification
                        </h3>
                        <p className="text-muted-foreground mb-2">
                          Verify your humanity through our multi-step process
                        </p>
                        <Button asChild size="sm">
                          <Link to="/verify">Start Verification</Link>
                        </Button>
                      </div>
                    </div>

                    <div className="flex items-start space-x-4">
                      <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white font-bold">
                        4
                      </div>
                      <div>
                        <h3 className="font-semibold mb-2">
                          Activate Protection
                        </h3>
                        <p className="text-muted-foreground mb-2">
                          Deploy your secure vault and enable protection
                          features
                        </p>
                        <Button asChild size="sm" variant="outline">
                          <Link to="/protect">Setup Protection</Link>
                        </Button>
                      </div>
                    </div>
                  </div>

                  <Alert>
                    <Zap className="h-4 w-4" />
                    <AlertDescription>
                      <strong>Note:</strong> HumanSeal is currently running on
                      Base Sepolia testnet. Make sure you have testnet ETH for
                      gas fees.
                    </AlertDescription>
                  </Alert>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Verification Tab */}
            <TabsContent value="verification" className="space-y-6">
              <div className="grid lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Human Verification Process</CardTitle>
                    <CardDescription>
                      Multi-layered approach to prove humanity
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-3">
                      <div className="p-3 border border-border/50 rounded-lg">
                        <h4 className="font-semibold flex items-center space-x-2">
                          <Users className="w-4 h-4" />
                          <span>Biometric Verification</span>
                        </h4>
                        <p className="text-sm text-muted-foreground mt-1">
                          Face scan with liveness detection to prevent spoofing
                        </p>
                      </div>

                      <div className="p-3 border border-border/50 rounded-lg">
                        <h4 className="font-semibold flex items-center space-x-2">
                          <Code className="w-4 h-4" />
                          <span>Interactive CAPTCHA</span>
                        </h4>
                        <p className="text-sm text-muted-foreground mt-1">
                          Advanced challenges to distinguish humans from bots
                        </p>
                      </div>

                      <div className="p-3 border border-border/50 rounded-lg">
                        <h4 className="font-semibold flex items-center space-x-2">
                          <Lock className="w-4 h-4" />
                          <span>Zero-Knowledge Proofs</span>
                        </h4>
                        <p className="text-sm text-muted-foreground mt-1">
                          Privacy-preserving verification without exposing
                          personal data
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Code Example</CardTitle>
                    <CardDescription>
                      Implementing human verification in your dApp
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="relative">
                      <pre className="bg-muted p-4 rounded-lg text-sm overflow-x-auto">
                        <code>{codeExamples.verification}</code>
                      </pre>
                      <Button
                        size="sm"
                        variant="outline"
                        className="absolute top-2 right-2"
                        onClick={() =>
                          copyToClipboard(
                            codeExamples.verification,
                            "verification",
                          )
                        }
                      >
                        {copiedCode === "verification" ? (
                          <CheckCircle className="w-4 h-4" />
                        ) : (
                          <Copy className="w-4 h-4" />
                        )}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Protection Tab */}
            <TabsContent value="protection" className="space-y-6">
              <div className="grid lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Anti-Drain Protection Features</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-3">
                      <div className="p-3 border border-border/50 rounded-lg">
                        <h4 className="font-semibold">Smart Contract Vault</h4>
                        <p className="text-sm text-muted-foreground">
                          Proxy vault that filters all transactions through
                          security checks
                        </p>
                      </div>

                      <div className="p-3 border border-border/50 rounded-lg">
                        <h4 className="font-semibold">Approval Monitoring</h4>
                        <p className="text-sm text-muted-foreground">
                          Real-time scanning and management of token approvals
                        </p>
                      </div>

                      <div className="p-3 border border-border/50 rounded-lg">
                        <h4 className="font-semibold">Transaction Delays</h4>
                        <p className="text-sm text-muted-foreground">
                          Configurable delays for suspicious transactions
                        </p>
                      </div>

                      <div className="p-3 border border-border/50 rounded-lg">
                        <h4 className="font-semibold">Daily Limits</h4>
                        <p className="text-sm text-muted-foreground">
                          Set maximum daily withdrawal amounts
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Protection Setup</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="relative">
                      <pre className="bg-muted p-4 rounded-lg text-sm overflow-x-auto">
                        <code>{codeExamples.protection}</code>
                      </pre>
                      <Button
                        size="sm"
                        variant="outline"
                        className="absolute top-2 right-2"
                        onClick={() =>
                          copyToClipboard(codeExamples.protection, "protection")
                        }
                      >
                        {copiedCode === "protection" ? (
                          <CheckCircle className="w-4 h-4" />
                        ) : (
                          <Copy className="w-4 h-4" />
                        )}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Recovery Tab */}
            <TabsContent value="recovery" className="space-y-6">
              <div className="grid lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Emergency Recovery Protocol</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-3">
                      <div className="p-3 border border-border/50 rounded-lg">
                        <h4 className="font-semibold">Threat Detection</h4>
                        <p className="text-sm text-muted-foreground">
                          Automatic detection of drain attacks and suspicious
                          activity
                        </p>
                      </div>

                      <div className="p-3 border border-border/50 rounded-lg">
                        <h4 className="font-semibold">Emergency Freeze</h4>
                        <p className="text-sm text-muted-foreground">
                          Instantly freeze wallet and revoke all token approvals
                        </p>
                      </div>

                      <div className="p-3 border border-border/50 rounded-lg">
                        <h4 className="font-semibold">Asset Recovery</h4>
                        <p className="text-sm text-muted-foreground">
                          Scan and recover remaining assets to secure wallet
                        </p>
                      </div>

                      <div className="p-3 border border-border/50 rounded-lg">
                        <h4 className="font-semibold">Identity Migration</h4>
                        <p className="text-sm text-muted-foreground">
                          Transfer verification status to new secure wallet
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Recovery Implementation</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="relative">
                      <pre className="bg-muted p-4 rounded-lg text-sm overflow-x-auto">
                        <code>{codeExamples.recovery}</code>
                      </pre>
                      <Button
                        size="sm"
                        variant="outline"
                        className="absolute top-2 right-2"
                        onClick={() =>
                          copyToClipboard(codeExamples.recovery, "recovery")
                        }
                      >
                        {copiedCode === "recovery" ? (
                          <CheckCircle className="w-4 h-4" />
                        ) : (
                          <Copy className="w-4 h-4" />
                        )}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* API Reference Tab */}
            <TabsContent value="api" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Smart Contract Addresses</CardTitle>
                  <CardDescription>
                    Deployed contracts on Base Sepolia testnet
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {Object.entries(contractAddresses).map(([name, address]) => (
                    <div
                      key={name}
                      className="flex items-center justify-between p-3 border border-border/50 rounded-lg"
                    >
                      <div>
                        <h4 className="font-semibold">{name}</h4>
                        <p className="text-sm font-mono text-muted-foreground">
                          {address}
                        </p>
                      </div>
                      <div className="flex space-x-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => copyToClipboard(address, name)}
                        >
                          {copiedCode === name ? (
                            <CheckCircle className="w-4 h-4" />
                          ) : (
                            <Copy className="w-4 h-4" />
                          )}
                        </Button>
                        <Button size="sm" variant="outline" asChild>
                          <a
                            href={`https://sepolia-explorer.base.org/address/${address}`}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <ExternalLink className="w-4 h-4" />
                          </a>
                        </Button>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <div className="grid md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Network Configuration</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="grid grid-cols-2 gap-2 text-sm">
                      <span className="text-muted-foreground">Network:</span>
                      <span className="font-mono">Base Sepolia</span>

                      <span className="text-muted-foreground">Chain ID:</span>
                      <span className="font-mono">84532</span>

                      <span className="text-muted-foreground">RPC URL:</span>
                      <span className="font-mono text-xs">
                        https://sepolia.base.org
                      </span>

                      <span className="text-muted-foreground">Explorer:</span>
                      <a
                        href="https://sepolia-explorer.base.org"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono text-xs text-primary hover:underline"
                      >
                        sepolia-explorer.base.org
                      </a>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Gas & Fees</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">
                          Human Verification:
                        </span>
                        <span className="font-semibold">10 HST</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">
                          Vault Creation:
                        </span>
                        <span className="font-semibold">50 HST</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">
                          Emergency Recovery:
                        </span>
                        <span className="font-semibold">25 HST</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">
                          Gas (ETH):
                        </span>
                        <span className="font-semibold">~0.001 ETH</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>Additional Resources</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-4">
                    <Button variant="outline" className="justify-start" asChild>
                      <a
                        href="https://github.com/humanseal/protocol"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Code className="w-4 h-4 mr-2" />
                        GitHub Repository
                      </a>
                    </Button>
                    <Button variant="outline" className="justify-start" asChild>
                      <a
                        href="https://docs.humanseal.xyz/whitepaper"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <FileText className="w-4 h-4 mr-2" />
                        Technical Whitepaper
                      </a>
                    </Button>
                    <Button variant="outline" className="justify-start" asChild>
                      <a
                        href="https://audit.humanseal.xyz"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Shield className="w-4 h-4 mr-2" />
                        Security Audit
                      </a>
                    </Button>
                    <Button variant="outline" className="justify-start" asChild>
                      <a
                        href="https://discord.gg/humanseal"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Users className="w-4 h-4 mr-2" />
                        Community Discord
                      </a>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}
