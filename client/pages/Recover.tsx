import React, { useState, useEffect } from "react";
import {
  Shield,
  RefreshCw,
  AlertCircle,
  FileSearch,
  Clock,
  CheckCircle,
  XCircle,
  Loader2,
  Camera,
  Key,
  Users,
  ArrowRight,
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
import { Alert, AlertDescription } from "../components/ui/alert";
import { useWeb3 } from "../contexts/Web3Context";
import { Link } from "react-router-dom";
import VerificationBadge from "../components/VerificationBadge";

interface RecoveryStep {
  id: string;
  title: string;
  description: string;
  status: "pending" | "in-progress" | "completed" | "failed";
  icon: any;
}

interface CompromisedAsset {
  token: string;
  amount: string;
  status: "lost" | "recoverable" | "recovered";
  txHash?: string;
}

export default function Recover() {
  const {
    isConnected,
    address,
    connect,
    isVerified,
    emergencyFreeze,
    isLoading,
    error,
  } = useWeb3();

  const [recoveryInProgress, setRecoveryInProgress] = useState(false);
  const [recoveryStarted, setRecoveryStarted] = useState(false);
  const [biometricVerified, setBiometricVerified] = useState(false);
  const [newWalletAddress, setNewWalletAddress] = useState("");

  const [recoverySteps, setRecoverySteps] = useState<RecoveryStep[]>([
    {
      id: "detect",
      title: "Threat Detection",
      description: "Analyze wallet for suspicious activity",
      status: "pending",
      icon: AlertCircle,
    },
    {
      id: "freeze",
      title: "Emergency Freeze",
      description: "Freeze wallet and revoke all approvals",
      status: "pending",
      icon: Shield,
    },
    {
      id: "verify",
      title: "Identity Verification",
      description: "Verify your identity with biometrics",
      status: "pending",
      icon: Camera,
    },
    {
      id: "scan",
      title: "Asset Recovery Scan",
      description: "Identify recoverable assets",
      status: "pending",
      icon: FileSearch,
    },
    {
      id: "transfer",
      title: "Asset Transfer",
      description: "Move assets to secure wallet",
      status: "pending",
      icon: RefreshCw,
    },
    {
      id: "migrate",
      title: "Identity Migration",
      description: "Transfer verification to new wallet",
      status: "pending",
      icon: Key,
    },
  ]);

  const [compromisedAssets] = useState<CompromisedAsset[]>([
    { token: "ETH", amount: "1.25", status: "recoverable" },
    { token: "USDC", amount: "500.00", status: "lost", txHash: "0xabc123..." },
    { token: "HST", amount: "1000.00", status: "recoverable" },
    { token: "LINK", amount: "45.50", status: "recovered" },
  ]);

  const [incidentDetails] = useState({
    detectedAt: "2024-01-15 14:30:00 UTC",
    riskLevel: "high",
    threatsBlocked: 3,
    assetsAtRisk: "2.1 ETH",
    suspiciousTransactions: [
      { hash: "0xdef456...", amount: "0.5 ETH", status: "blocked" },
      { hash: "0xghi789...", amount: "200 USDC", status: "completed" },
      { hash: "0xjkl012...", amount: "500 HST", status: "blocked" },
    ],
  });

  useEffect(() => {
    if (recoveryInProgress) {
      simulateRecoveryProcess();
    }
  }, [recoveryInProgress]);

  const simulateRecoveryProcess = async () => {
    const steps = [...recoverySteps];

    for (let i = 0; i < steps.length; i++) {
      // Set current step to in-progress
      steps[i].status = "in-progress";
      setRecoverySteps([...steps]);

      await new Promise((resolve) => setTimeout(resolve, 2000));

      // Mark as completed (or failed for some steps)
      if (i === 1 && !biometricVerified) {
        steps[i].status = "failed";
        setRecoverySteps([...steps]);
        setRecoveryInProgress(false);
        return;
      }

      steps[i].status = "completed";
      setRecoverySteps([...steps]);
    }

    setRecoveryInProgress(false);
  };

  const handleStartRecovery = async () => {
    setRecoveryStarted(true);
    setRecoveryInProgress(true);
  };

  const handleBiometricVerification = () => {
    // Simulate biometric verification
    setTimeout(() => {
      setBiometricVerified(true);
    }, 3000);
  };

  const handleSetNewWallet = () => {
    const newAddress =
      "0x" +
      Array.from({ length: 40 }, () =>
        Math.floor(Math.random() * 16).toString(16),
      ).join("");
    setNewWalletAddress(newAddress);
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case "in-progress":
        return <Loader2 className="w-5 h-5 text-blue-500 animate-spin" />;
      case "failed":
        return <XCircle className="w-5 h-5 text-red-500" />;
      default:
        return <Clock className="w-5 h-5 text-muted-foreground" />;
    }
  };

  const getAssetStatusColor = (status: string) => {
    switch (status) {
      case "recovered":
        return "text-green-500";
      case "recoverable":
        return "text-blue-500";
      case "lost":
        return "text-red-500";
      default:
        return "text-muted-foreground";
    }
  };

  const completedSteps = recoverySteps.filter(
    (step) => step.status === "completed",
  ).length;
  const progressPercentage = (completedSteps / recoverySteps.length) * 100;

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
                  Emergency Recovery Protocol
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
              Emergency Recovery
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              Restore your wallet and assets after a security incident
            </p>
          </div>

          {error && (
            <Alert variant="destructive" className="mb-8">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          {/* Connection Check */}
          {!isConnected && (
            <Card className="max-w-2xl mx-auto border-border/50 bg-card/50 backdrop-blur-sm">
              <CardHeader className="text-center">
                <CardTitle>Connect Your Wallet</CardTitle>
                <CardDescription>
                  Connect your wallet to access recovery features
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
                  You must be a verified human to use recovery features
                </CardDescription>
              </CardHeader>
              <CardContent className="text-center">
                <Button asChild size="lg">
                  <Link to="/verify">Get Verified</Link>
                </Button>
              </CardContent>
            </Card>
          )}

          {/* Main Recovery Interface */}
          {isConnected && isVerified && (
            <div className="space-y-8">
              {!recoveryStarted ? (
                <div className="grid lg:grid-cols-2 gap-8">
                  {/* Incident Detection */}
                  <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
                    <CardHeader>
                      <div className="flex items-center space-x-2">
                        <AlertCircle className="w-6 h-6 text-red-500" />
                        <CardTitle className="text-red-500">
                          Security Incident Detected
                        </CardTitle>
                      </div>
                      <CardDescription>
                        Suspicious activity detected on your wallet
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="p-3 bg-red-50 dark:bg-red-900/20 rounded-lg">
                          <p className="text-sm font-semibold text-red-700 dark:text-red-300">
                            Risk Level
                          </p>
                          <p className="text-lg font-bold text-red-600 dark:text-red-400 uppercase">
                            {incidentDetails.riskLevel}
                          </p>
                        </div>
                        <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                          <p className="text-sm font-semibold text-blue-700 dark:text-blue-300">
                            Threats Blocked
                          </p>
                          <p className="text-lg font-bold text-blue-600 dark:text-blue-400">
                            {incidentDetails.threatsBlocked}
                          </p>
                        </div>
                      </div>

                      <div>
                        <p className="text-sm font-semibold mb-2">
                          Detected At
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {incidentDetails.detectedAt}
                        </p>
                      </div>

                      <div>
                        <p className="text-sm font-semibold mb-2">
                          Assets at Risk
                        </p>
                        <p className="text-lg font-bold text-yellow-600 dark:text-yellow-400">
                          {incidentDetails.assetsAtRisk}
                        </p>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Recovery Options */}
                  <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
                    <CardHeader>
                      <CardTitle>Recovery Options</CardTitle>
                      <CardDescription>
                        Choose how to respond to this security incident
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-3">
                        <div className="p-4 border border-border/50 rounded-lg hover:bg-accent/50 cursor-pointer">
                          <div className="flex items-center justify-between">
                            <div>
                              <h3 className="font-semibold">
                                Full Recovery Protocol
                              </h3>
                              <p className="text-sm text-muted-foreground">
                                Complete asset recovery and identity migration
                              </p>
                            </div>
                            <ArrowRight className="w-5 h-5 text-primary" />
                          </div>
                        </div>

                        <div className="p-4 border border-border/50 rounded-lg">
                          <div className="flex items-center justify-between">
                            <div>
                              <h3 className="font-semibold">
                                Emergency Freeze Only
                              </h3>
                              <p className="text-sm text-muted-foreground">
                                Freeze wallet without asset recovery
                              </p>
                            </div>
                            <Button variant="outline" onClick={emergencyFreeze}>
                              Freeze Now
                            </Button>
                          </div>
                        </div>

                        <div className="p-4 border border-border/50 rounded-lg opacity-50">
                          <div className="flex items-center justify-between">
                            <div>
                              <h3 className="font-semibold">Manual Recovery</h3>
                              <p className="text-sm text-muted-foreground">
                                Handle recovery manually (advanced users)
                              </p>
                            </div>
                            <Badge variant="secondary">Coming Soon</Badge>
                          </div>
                        </div>
                      </div>

                      <Alert>
                        <AlertCircle className="h-4 w-4" />
                        <AlertDescription>
                          Recovery process requires 25 HST tokens as gas fee
                        </AlertDescription>
                      </Alert>

                      <Button
                        onClick={handleStartRecovery}
                        size="lg"
                        className="w-full"
                        disabled={isLoading}
                      >
                        {isLoading ? (
                          <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        ) : null}
                        Start Full Recovery
                      </Button>
                    </CardContent>
                  </Card>
                </div>
              ) : (
                <div className="grid lg:grid-cols-3 gap-8">
                  {/* Recovery Progress */}
                  <div className="lg:col-span-2 space-y-6">
                    <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
                      <CardHeader>
                        <CardTitle>Recovery Progress</CardTitle>
                        <CardDescription>
                          Step-by-step recovery process
                        </CardDescription>
                        <Progress value={progressPercentage} className="h-3" />
                        <p className="text-sm text-muted-foreground">
                          {completedSteps} of {recoverySteps.length} steps
                          completed
                        </p>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        {recoverySteps.map((step, index) => (
                          <div
                            key={step.id}
                            className="flex items-center space-x-4 p-3 border border-border/50 rounded-lg"
                          >
                            <div className="flex-shrink-0">
                              {getStatusIcon(step.status)}
                            </div>
                            <div className="flex-1">
                              <h3 className="font-semibold">{step.title}</h3>
                              <p className="text-sm text-muted-foreground">
                                {step.description}
                              </p>
                            </div>
                            <Badge
                              variant={
                                step.status === "completed"
                                  ? "default"
                                  : step.status === "in-progress"
                                    ? "secondary"
                                    : step.status === "failed"
                                      ? "destructive"
                                      : "outline"
                              }
                            >
                              {step.status.replace("-", " ")}
                            </Badge>
                          </div>
                        ))}
                      </CardContent>
                    </Card>

                    {/* Biometric Verification Modal */}
                    {recoverySteps[2].status === "in-progress" &&
                      !biometricVerified && (
                        <Card className="border-primary/50 bg-primary/5">
                          <CardHeader>
                            <CardTitle className="flex items-center space-x-2">
                              <Camera className="w-5 h-5" />
                              <span>Biometric Verification Required</span>
                            </CardTitle>
                            <CardDescription>
                              Verify your identity to continue recovery
                            </CardDescription>
                          </CardHeader>
                          <CardContent className="text-center space-y-4">
                            <div className="w-32 h-32 border-2 border-dashed border-primary rounded-lg mx-auto flex items-center justify-center">
                              <Camera className="w-8 h-8 text-primary" />
                            </div>
                            <Button onClick={handleBiometricVerification}>
                              Start Face Verification
                            </Button>
                          </CardContent>
                        </Card>
                      )}

                    {/* New Wallet Setup */}
                    {recoverySteps[5].status === "in-progress" && (
                      <Card className="border-primary/50 bg-primary/5">
                        <CardHeader>
                          <CardTitle>Setup New Secure Wallet</CardTitle>
                          <CardDescription>
                            Create or connect a new wallet for your recovered
                            assets
                          </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          {!newWalletAddress ? (
                            <div className="text-center">
                              <Button onClick={handleSetNewWallet}>
                                Generate New Wallet
                              </Button>
                            </div>
                          ) : (
                            <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                              <p className="text-sm font-semibold text-green-700 dark:text-green-300">
                                New Wallet Address
                              </p>
                              <p className="font-mono text-sm mt-1">
                                {newWalletAddress}
                              </p>
                            </div>
                          )}
                        </CardContent>
                      </Card>
                    )}
                  </div>

                  {/* Asset Recovery Status */}
                  <div className="space-y-6">
                    <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
                      <CardHeader>
                        <CardTitle>Asset Recovery Status</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        {compromisedAssets.map((asset, index) => (
                          <div
                            key={index}
                            className="flex items-center justify-between p-3 border border-border/50 rounded-lg"
                          >
                            <div>
                              <p className="font-semibold">
                                {asset.amount} {asset.token}
                              </p>
                              <p
                                className={`text-sm capitalize ${getAssetStatusColor(asset.status)}`}
                              >
                                {asset.status}
                              </p>
                            </div>
                            <div className="text-right">
                              {asset.status === "recovered" && (
                                <CheckCircle className="w-5 h-5 text-green-500" />
                              )}
                              {asset.status === "recoverable" && (
                                <RefreshCw className="w-5 h-5 text-blue-500" />
                              )}
                              {asset.status === "lost" && (
                                <XCircle className="w-5 h-5 text-red-500" />
                              )}
                            </div>
                          </div>
                        ))}
                      </CardContent>
                    </Card>

                    <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
                      <CardHeader>
                        <CardTitle>Recovery Summary</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">
                            Total Assets:
                          </span>
                          <span className="font-semibold">4 tokens</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">
                            Recoverable:
                          </span>
                          <span className="font-semibold text-blue-500">
                            2 tokens
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">
                            Recovered:
                          </span>
                          <span className="font-semibold text-green-500">
                            1 token
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Lost:</span>
                          <span className="font-semibold text-red-500">
                            1 token
                          </span>
                        </div>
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
