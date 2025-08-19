import React, { useState, useEffect } from "react";
import {
  Shield,
  Lock,
  AlertTriangle,
  Zap,
  Plus,
  Settings,
  Eye,
  EyeOff,
  Loader2,
  CheckCircle,
  XCircle,
  TrendingUp,
  TrendingDown,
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
import { Progress } from "../components/ui/progress";
import { Switch } from "../components/ui/switch";
import { Alert, AlertDescription } from "../components/ui/alert";
import { useWeb3 } from "../contexts/Web3Context";
import { Link } from "react-router-dom";
import VerificationBadge from "../components/VerificationBadge";

interface VaultData {
  address: string;
  balance: string;
  isActive: boolean;
  riskLevel: "low" | "medium" | "high";
  lastActivity: string;
  dailyLimit: string;
  dailySpent: string;
}

interface SecurityFeature {
  id: string;
  name: string;
  description: string;
  enabled: boolean;
  risk: "low" | "medium" | "high";
}

export default function Protect() {
  const {
    isConnected,
    address,
    connect,
    balance,
    utilityTokenBalance,
    isVerified,
    emergencyFreeze,
    isLoading,
    error,
  } = useWeb3();

  const [hasVault, setHasVault] = useState(false);
  const [vaultData, setVaultData] = useState<VaultData | null>(null);
  const [protectionEnabled, setProtectionEnabled] = useState(false);
  const [securityFeatures, setSecurityFeatures] = useState<SecurityFeature[]>([
    {
      id: "approval-scanner",
      name: "Approval Scanner",
      description: "Monitor and manage token approvals",
      enabled: true,
      risk: "high",
    },
    {
      id: "transaction-delay",
      name: "Transaction Delay",
      description: "5-minute delay for suspicious transactions",
      enabled: true,
      risk: "medium",
    },
    {
      id: "daily-limits",
      name: "Daily Limits",
      description: "Restrict daily withdrawal amounts",
      enabled: true,
      risk: "low",
    },
    {
      id: "whitelist-only",
      name: "Whitelist Only",
      description: "Only allow transactions to whitelisted addresses",
      enabled: false,
      risk: "high",
    },
  ]);

  const [recentTransactions] = useState([
    {
      type: "deposit",
      amount: "0.5 ETH",
      status: "completed",
      time: "2 hours ago",
    },
    {
      type: "transfer",
      amount: "100 HST",
      status: "pending",
      time: "1 hour ago",
    },
    { type: "approval", amount: "USDC", status: "blocked", time: "30 min ago" },
  ]);

  useEffect(() => {
    // Simulate vault data loading
    if (isConnected && isVerified) {
      setTimeout(() => {
        setVaultData({
          address: "0x742d35Cc6C4165C3e3C1c65497FcF3d2Ae7Ea123",
          balance: "2.45",
          isActive: true,
          riskLevel: "low",
          lastActivity: "2 hours ago",
          dailyLimit: "1000",
          dailySpent: "150",
        });
        setHasVault(true);
      }, 1000);
    }
  }, [isConnected, isVerified]);

  const handleCreateVault = async () => {
    try {
      // Simulate vault creation
      setHasVault(true);
      setVaultData({
        address: "0x742d35Cc6C4165C3e3C1c65497FcF3d2Ae7Ea123",
        balance: "0.00",
        isActive: false,
        riskLevel: "low",
        lastActivity: "Just now",
        dailyLimit: "1000",
        dailySpent: "0",
      });
    } catch (error) {
      console.error("Error creating vault:", error);
    }
  };

  const handleToggleProtection = async (enabled: boolean) => {
    setProtectionEnabled(enabled);
    if (vaultData) {
      setVaultData({ ...vaultData, isActive: enabled });
    }
  };

  const handleToggleFeature = (featureId: string) => {
    setSecurityFeatures((features) =>
      features.map((feature) =>
        feature.id === featureId
          ? { ...feature, enabled: !feature.enabled }
          : feature,
      ),
    );
  };

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case "low":
        return "text-green-500";
      case "medium":
        return "text-yellow-500";
      case "high":
        return "text-red-500";
      default:
        return "text-muted-foreground";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle className="w-4 h-4 text-green-500" />;
      case "pending":
        return <Loader2 className="w-4 h-4 text-yellow-500 animate-spin" />;
      case "blocked":
        return <XCircle className="w-4 h-4 text-red-500" />;
      default:
        return null;
    }
  };

  const securityScore = Math.round(
    (securityFeatures.filter((f) => f.enabled).length /
      securityFeatures.length) *
      100,
  );

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="particle" />
        ))}
      </div>
      <div className="absolute inset-0 matrix-bg opacity-10" />

      {/* Header */}
      <header className="border-b cyber-border backdrop-blur-md bg-card/80 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between animate-slide-down">
            <Link to="/" className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center cyber-glow animate-pulse-slow">
                <Shield className="w-6 h-6 text-background" />
              </div>
              <div>
                <h1 className="text-2xl font-bold font-orbitron cyber-text-glow bg-gradient-to-r from-primary via-accent to-cyber-purple bg-clip-text text-transparent">
                  HumanSeal
                </h1>
                <p className="text-xs text-muted-foreground font-jetbrains tracking-wider">
                  ANTI-DRAIN PROTECTION SYSTEM
                </p>
              </div>
            </Link>

            {isConnected && (
              <div className="flex items-center space-x-3">
                <Badge
                  variant="secondary"
                  className="cyber-border font-jetbrains"
                >
                  {address?.slice(0, 6)}...{address?.slice(-4)}
                </Badge>
                <VerificationBadge isVerified={isVerified} variant="compact" />
              </div>
            )}
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Wallet Protection
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              Advanced smart contract protection against drain attacks and
              approval exploits
            </p>
          </div>

          {error && (
            <Alert variant="destructive" className="mb-8">
              <AlertTriangle className="h-4 w-4" />
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          {/* Connection Check */}
          {!isConnected && (
            <Card className="max-w-2xl mx-auto border-border/50 bg-card/50 backdrop-blur-sm">
              <CardHeader className="text-center">
                <CardTitle>Connect Your Wallet</CardTitle>
                <CardDescription>
                  Connect your wallet to access protection features
                </CardDescription>
              </CardHeader>
              <CardContent className="text-center">
                <Button onClick={connect} size="lg">
                  Connect Wallet
                </Button>
              </CardContent>
            </Card>
          )}

          {/* Verification Check */}
          {isConnected && !isVerified && (
            <Card className="max-w-2xl mx-auto border-border/50 bg-card/50 backdrop-blur-sm">
              <CardHeader className="text-center">
                <CardTitle>Verification Required</CardTitle>
                <CardDescription>
                  You must be a verified human to use protection features
                </CardDescription>
              </CardHeader>
              <CardContent className="text-center">
                <Button asChild size="lg">
                  <Link to="/verify">Get Verified</Link>
                </Button>
              </CardContent>
            </Card>
          )}

          {/* Main Dashboard */}
          {isConnected && isVerified && (
            <div className="space-y-8">
              {/* Security Overview */}
              <div className="grid md:grid-cols-3 gap-6">
                <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg">Security Score</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center space-x-4">
                      <div className="flex-1">
                        <Progress value={securityScore} className="h-3" />
                      </div>
                      <span className="text-2xl font-bold">
                        {securityScore}%
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground mt-2">
                      Based on enabled security features
                    </p>
                  </CardContent>
                </Card>

                <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg">Protection Status</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center space-x-3">
                      <div
                        className={`w-3 h-3 rounded-full ${protectionEnabled ? "bg-green-500" : "bg-red-500"}`}
                      />
                      <span className="font-semibold">
                        {protectionEnabled ? "Active" : "Inactive"}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground mt-2">
                      {protectionEnabled
                        ? "Your wallet is protected"
                        : "Enable protection to secure your wallet"}
                    </p>
                  </CardContent>
                </Card>

                <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg">Vault Balance</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">
                      {vaultData?.balance || "0.00"} ETH
                    </div>
                    <p className="text-sm text-muted-foreground mt-2">
                      Protected assets in vault
                    </p>
                  </CardContent>
                </Card>
              </div>

              {/* Vault Management */}
              {!hasVault ? (
                <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
                  <CardHeader className="text-center">
                    <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center mx-auto mb-4">
                      <Plus className="w-8 h-8 text-white" />
                    </div>
                    <CardTitle className="text-2xl">
                      Create Protection Vault
                    </CardTitle>
                    <CardDescription className="text-lg">
                      Deploy your secure vault to start protecting your assets
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="text-center space-y-6">
                    <div className="grid md:grid-cols-3 gap-4 text-left">
                      <div className="p-4 border border-border/50 rounded-lg">
                        <Shield className="w-6 h-6 text-primary mb-2" />
                        <h3 className="font-semibold mb-1">
                          Smart Contract Security
                        </h3>
                        <p className="text-sm text-muted-foreground">
                          Proxy vault protects against drain attacks
                        </p>
                      </div>
                      <div className="p-4 border border-border/50 rounded-lg">
                        <Eye className="w-6 h-6 text-primary mb-2" />
                        <h3 className="font-semibold mb-1">
                          Real-time Monitoring
                        </h3>
                        <p className="text-sm text-muted-foreground">
                          24/7 transaction analysis and alerts
                        </p>
                      </div>
                      <div className="p-4 border border-border/50 rounded-lg">
                        <Zap className="w-6 h-6 text-primary mb-2" />
                        <h3 className="font-semibold mb-1">
                          Emergency Controls
                        </h3>
                        <p className="text-sm text-muted-foreground">
                          Instant freeze and recovery options
                        </p>
                      </div>
                    </div>

                    <div className="p-4 bg-muted/50 rounded-lg">
                      <p className="text-sm">
                        <strong>Cost:</strong> 50 HST tokens + gas fees
                      </p>
                      <p className="text-sm text-muted-foreground">
                        Current balance: {utilityTokenBalance} HST
                      </p>
                    </div>

                    <Button
                      onClick={handleCreateVault}
                      size="lg"
                      disabled={
                        isLoading || parseFloat(utilityTokenBalance) < 50
                      }
                    >
                      {isLoading ? (
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      ) : null}
                      Create Protection Vault
                    </Button>
                  </CardContent>
                </Card>
              ) : (
                <div className="grid lg:grid-cols-3 gap-6">
                  {/* Vault Overview */}
                  <div className="lg:col-span-2 space-y-6">
                    <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
                      <CardHeader>
                        <div className="flex items-center justify-between">
                          <CardTitle>Vault Overview</CardTitle>
                          <div className="flex items-center space-x-2">
                            <span className="text-sm">Protection</span>
                            <Switch
                              checked={protectionEnabled}
                              onCheckedChange={handleToggleProtection}
                            />
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="grid md:grid-cols-2 gap-4">
                          <div>
                            <p className="text-sm text-muted-foreground">
                              Vault Address
                            </p>
                            <p className="font-mono text-sm">
                              {vaultData?.address}
                            </p>
                          </div>
                          <div>
                            <p className="text-sm text-muted-foreground">
                              Last Activity
                            </p>
                            <p className="text-sm">{vaultData?.lastActivity}</p>
                          </div>
                          <div>
                            <p className="text-sm text-muted-foreground">
                              Risk Level
                            </p>
                            <Badge
                              variant={
                                vaultData?.riskLevel === "low"
                                  ? "default"
                                  : "destructive"
                              }
                              className={getRiskColor(
                                vaultData?.riskLevel || "low",
                              )}
                            >
                              {vaultData?.riskLevel?.toUpperCase()}
                            </Badge>
                          </div>
                          <div>
                            <p className="text-sm text-muted-foreground">
                              Daily Usage
                            </p>
                            <p className="text-sm">
                              {vaultData?.dailySpent} / {vaultData?.dailyLimit}{" "}
                              HST
                            </p>
                          </div>
                        </div>

                        <div className="flex gap-2">
                          <Button variant="outline" size="sm">
                            <Settings className="w-4 h-4 mr-2" />
                            Configure
                          </Button>
                          <Button
                            variant="destructive"
                            size="sm"
                            onClick={emergencyFreeze}
                          >
                            <AlertTriangle className="w-4 h-4 mr-2" />
                            Emergency Freeze
                          </Button>
                        </div>
                      </CardContent>
                    </Card>

                    {/* Security Features */}
                    <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
                      <CardHeader>
                        <CardTitle>Security Features</CardTitle>
                        <CardDescription>
                          Configure protection mechanisms for your vault
                        </CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        {securityFeatures.map((feature) => (
                          <div
                            key={feature.id}
                            className="flex items-center justify-between p-3 border border-border/50 rounded-lg"
                          >
                            <div className="flex-1">
                              <div className="flex items-center space-x-2">
                                <h3 className="font-semibold">
                                  {feature.name}
                                </h3>
                                <Badge
                                  variant="outline"
                                  className={getRiskColor(feature.risk)}
                                >
                                  {feature.risk}
                                </Badge>
                              </div>
                              <p className="text-sm text-muted-foreground">
                                {feature.description}
                              </p>
                            </div>
                            <Switch
                              checked={feature.enabled}
                              onCheckedChange={() =>
                                handleToggleFeature(feature.id)
                              }
                            />
                          </div>
                        ))}
                      </CardContent>
                    </Card>
                  </div>

                  {/* Recent Activity */}
                  <div className="space-y-6">
                    <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
                      <CardHeader>
                        <CardTitle>Recent Activity</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        {recentTransactions.map((tx, index) => (
                          <div
                            key={index}
                            className="flex items-center justify-between p-3 border border-border/50 rounded-lg"
                          >
                            <div className="flex items-center space-x-3">
                              {getStatusIcon(tx.status)}
                              <div>
                                <p className="font-semibold text-sm capitalize">
                                  {tx.type}
                                </p>
                                <p className="text-xs text-muted-foreground">
                                  {tx.time}
                                </p>
                              </div>
                            </div>
                            <div className="text-right">
                              <p className="font-semibold text-sm">
                                {tx.amount}
                              </p>
                              <p className="text-xs text-muted-foreground capitalize">
                                {tx.status}
                              </p>
                            </div>
                          </div>
                        ))}
                      </CardContent>
                    </Card>

                    <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
                      <CardHeader>
                        <CardTitle>Quick Actions</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-2">
                        <Button
                          variant="outline"
                          className="w-full justify-start"
                        >
                          <TrendingUp className="w-4 h-4 mr-2" />
                          Deposit Assets
                        </Button>
                        <Button
                          variant="outline"
                          className="w-full justify-start"
                        >
                          <TrendingDown className="w-4 h-4 mr-2" />
                          Withdraw Assets
                        </Button>
                        <Button
                          variant="outline"
                          className="w-full justify-start"
                        >
                          <Eye className="w-4 h-4 mr-2" />
                          View Approvals
                        </Button>
                        <Button
                          variant="outline"
                          className="w-full justify-start"
                        >
                          <Settings className="w-4 h-4 mr-2" />
                          Settings
                        </Button>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
