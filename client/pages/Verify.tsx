import React, { useState, useEffect, useRef } from "react";
import {
  Shield,
  CheckCircle,
  User,
  Camera,
  Brain,
  Loader2,
  AlertCircle,
  ArrowRight,
  Coins,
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
import { useWeb3 } from "../contexts/Web3Context";
import { Link } from "react-router-dom";
import { Alert, AlertDescription } from "../components/ui/alert";
import VerificationBadge from "../components/VerificationBadge";
import VerificationNFTCard from "../components/VerificationNFTCard";

interface VerificationStep {
  id: string;
  title: string;
  description: string;
  icon: any;
  completed: boolean;
  current: boolean;
}

export default function Verify() {
  const {
    isConnected,
    address,
    connect,
    isVerified,
    utilityTokenBalance,
    requestUtilityTokens,
    verifyHuman,
    isLoading,
    error,
  } = useWeb3();
  const [verificationSteps, setVerificationSteps] = useState<
    VerificationStep[]
  >([
    {
      id: "wallet",
      title: "Connect Wallet",
      description: "Connect your wallet to Base Sepolia",
      icon: Shield,
      completed: false,
      current: true,
    },
    {
      id: "tokens",
      title: "Get Utility Tokens",
      description: "Receive HST tokens for verification fees",
      icon: Coins,
      completed: false,
      current: false,
    },
    {
      id: "captcha",
      title: "CAPTCHA Challenge",
      description: "Prove you are not a bot",
      icon: Brain,
      completed: false,
      current: false,
    },
    {
      id: "biometric",
      title: "Biometric Verification",
      description: "Face scan with liveness detection",
      icon: Camera,
      completed: false,
      current: false,
    },
    {
      id: "mint",
      title: "Mint Verification NFT",
      description: "Receive your soulbound verification NFT",
      icon: CheckCircle,
      completed: false,
      current: false,
    },
  ]);

  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [captchaCompleted, setCaptchaCompleted] = useState(false);
  const [biometricCompleted, setBiometricCompleted] = useState(false);
  const [faceVerificationStarted, setFaceVerificationStarted] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // CAPTCHA state
  const [captchaQuestion, setCaptchaQuestion] = useState({
    num1: 0,
    num2: 0,
    answer: 0,
  });
  const [captchaInput, setCaptchaInput] = useState("");

  useEffect(() => {
    updateVerificationSteps();
  }, [
    isConnected,
    utilityTokenBalance,
    captchaCompleted,
    biometricCompleted,
    isVerified,
  ]);

  useEffect(() => {
    // Generate new CAPTCHA question
    const num1 = Math.floor(Math.random() * 10) + 1;
    const num2 = Math.floor(Math.random() * 10) + 1;
    setCaptchaQuestion({ num1, num2, answer: num1 + num2 });
  }, []);

  const updateVerificationSteps = () => {
    const steps = [...verificationSteps];

    // Update wallet connection step
    steps[0].completed = isConnected;
    steps[0].current = !isConnected;

    // Update tokens step
    steps[1].completed = isConnected && parseFloat(utilityTokenBalance) >= 10;
    steps[1].current = isConnected && !steps[1].completed;

    // Update CAPTCHA step
    steps[2].completed = captchaCompleted;
    steps[2].current = steps[1].completed && !captchaCompleted;

    // Update biometric step
    steps[3].completed = biometricCompleted;
    steps[3].current = captchaCompleted && !biometricCompleted;

    // Update mint step
    steps[4].completed = isVerified;
    steps[4].current = biometricCompleted && !isVerified;

    setVerificationSteps(steps);

    // Update current step index
    const currentIndex = steps.findIndex((step) => step.current);
    setCurrentStepIndex(currentIndex !== -1 ? currentIndex : steps.length);
  };

  const handleCaptchaSubmit = () => {
    if (parseInt(captchaInput) === captchaQuestion.answer) {
      setCaptchaCompleted(true);
      setCaptchaInput("");
    } else {
      alert("Incorrect answer. Please try again.");
      setCaptchaInput("");
      // Generate new question
      const num1 = Math.floor(Math.random() * 10) + 1;
      const num2 = Math.floor(Math.random() * 10) + 1;
      setCaptchaQuestion({ num1, num2, answer: num1 + num2 });
    }
  };

  const startFaceVerification = async () => {
    try {
      setFaceVerificationStarted(true);
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (error) {
      console.error("Error accessing camera:", error);
      alert(
        "Unable to access camera. Please ensure you have granted camera permissions.",
      );
    }
  };

  const captureFaceImage = () => {
    if (videoRef.current && canvasRef.current) {
      const canvas = canvasRef.current;
      const video = videoRef.current;
      const ctx = canvas.getContext("2d");

      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;

      if (ctx) {
        ctx.drawImage(video, 0, 0);

        // Simulate face verification process
        setTimeout(() => {
          setBiometricCompleted(true);
          // Stop camera stream
          const stream = video.srcObject as MediaStream;
          if (stream) {
            stream.getTracks().forEach((track) => track.stop());
          }
          setFaceVerificationStarted(false);
        }, 2000);
      }
    }
  };

  const handleMintVerificationNFT = async () => {
    try {
      // Generate a simple proof (in real implementation, this would be a zk-proof)
      const proof =
        "0x" +
        Array.from({ length: 64 }, () =>
          Math.floor(Math.random() * 16).toString(16),
        ).join("");
      await verifyHuman(proof);
    } catch (error) {
      console.error("Error minting verification NFT:", error);
    }
  };

  const getProgressPercentage = () => {
    const completedSteps = verificationSteps.filter(
      (step) => step.completed,
    ).length;
    return (completedSteps / verificationSteps.length) * 100;
  };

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
                  HUMAN VERIFICATION SYSTEM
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
                <VerificationBadge isVerified={isVerified} variant="detailed" />
              </div>
            )}
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-12 relative z-10">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12 animate-slide-up">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 font-orbitron cyber-text-glow bg-gradient-to-r from-primary via-accent to-cyber-purple bg-clip-text text-transparent">
              HUMAN VERIFICATION
            </h1>
            <p className="text-xl text-muted-foreground mb-8 font-jetbrains tracking-wide">
              COMPLETE OUR ADVANCED VERIFICATION PROCESS TO PROVE YOUR HUMANITY
              AND SECURE YOUR WALLET
            </p>

            {/* Progress */}
            <div className="max-w-2xl mx-auto animate-scale-in">
              <Progress
                value={getProgressPercentage()}
                className="h-3 mb-4 cyber-glow"
              />
              <p className="text-sm text-muted-foreground font-jetbrains tracking-wide">
                STEP {currentStepIndex + 1} OF {verificationSteps.length}
              </p>
            </div>
          </div>

          {error && (
            <Alert variant="destructive" className="mb-8">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          {/* Verification Steps */}
          <div className="grid md:grid-cols-2 gap-8">
            {/* Steps Overview */}
            <div className="space-y-4 animate-fade-in">
              <h2 className="text-2xl font-semibold mb-6 font-orbitron cyber-text-glow">
                VERIFICATION STEPS
              </h2>
              {verificationSteps.map((step, index) => (
                <Card
                  key={step.id}
                  className={`cyber-card transition-all duration-500 ${
                    step.current
                      ? "cyber-glow-strong border-primary/80"
                      : step.completed
                        ? "border-green-500/50 bg-green-500/5"
                        : "border-border/30"
                  }`}
                >
                  <CardContent className="p-4 scan-lines">
                    <div className="flex items-center space-x-3">
                      <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center cyber-glow transition-all duration-300 ${
                          step.completed
                            ? "bg-green-500"
                            : step.current
                              ? "bg-primary"
                              : "bg-muted"
                        }`}
                      >
                        {step.completed ? (
                          <CheckCircle className="w-5 h-5 text-background" />
                        ) : (
                          <step.icon className="w-5 h-5 text-background" />
                        )}
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold font-orbitron">
                          {step.title.toUpperCase()}
                        </h3>
                        <p className="text-sm text-muted-foreground font-jetbrains">
                          {step.description.toUpperCase()}
                        </p>
                      </div>
                      {step.current && (
                        <Badge
                          variant="secondary"
                          className="cyber-border font-jetbrains animate-pulse"
                        >
                          CURRENT
                        </Badge>
                      )}
                      {step.completed && (
                        <Badge
                          variant="default"
                          className="cyber-glow font-jetbrains"
                        >
                          COMPLETE
                        </Badge>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Current Step Content */}
            <div className="animate-scale-in">
              <Card className="cyber-card cyber-glow backdrop-blur-sm">
                <CardHeader className="scan-lines">
                  <CardTitle className="flex items-center space-x-2 font-orbitron">
                    <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center cyber-glow animate-pulse">
                      {verificationSteps[currentStepIndex]?.icon &&
                        React.createElement(
                          verificationSteps[currentStepIndex].icon,
                          { className: "w-4 h-4 text-background" },
                        )}
                    </div>
                    <span className="cyber-text-glow">
                      {verificationSteps[
                        currentStepIndex
                      ]?.title?.toUpperCase()}
                    </span>
                  </CardTitle>
                  <CardDescription className="font-jetbrains tracking-wide">
                    {verificationSteps[
                      currentStepIndex
                    ]?.description?.toUpperCase()}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Step 1: Connect Wallet */}
                  {currentStepIndex === 0 && (
                    <div className="text-center space-y-4 animate-fade-in">
                      <p className="text-muted-foreground font-jetbrains tracking-wide">
                        CONNECT YOUR WALLET TO BASE SEPOLIA TESTNET TO BEGIN
                        VERIFICATION
                      </p>
                      <Button
                        onClick={connect}
                        size="lg"
                        disabled={isLoading}
                        className="neon-button font-jetbrains"
                      >
                        {isLoading ? (
                          <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        ) : null}
                        CONNECT WALLET
                      </Button>
                    </div>
                  )}

                  {/* Step 2: Get Utility Tokens */}
                  {currentStepIndex === 1 && (
                    <div className="text-center space-y-4 animate-fade-in">
                      <p className="text-muted-foreground font-jetbrains tracking-wide">
                        GET HST UTILITY TOKENS FROM OUR FAUCET. YOU NEED 10 HST
                        TO PAY FOR VERIFICATION FEES.
                      </p>
                      <div className="p-4 cyber-card cyber-glow">
                        <p className="text-sm font-jetbrains">
                          CURRENT BALANCE:{" "}
                          <span className="font-semibold text-primary">
                            {utilityTokenBalance} HST
                          </span>
                        </p>
                        <p className="text-sm text-muted-foreground font-jetbrains">
                          REQUIRED: 10 HST
                        </p>
                      </div>
                      <Button
                        onClick={requestUtilityTokens}
                        size="lg"
                        disabled={isLoading}
                        className="neon-button font-jetbrains"
                      >
                        {isLoading ? (
                          <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        ) : null}
                        REQUEST HST TOKENS
                      </Button>
                    </div>
                  )}

                  {/* Step 3: CAPTCHA */}
                  {currentStepIndex === 2 && (
                    <div className="text-center space-y-4 animate-fade-in">
                      <p className="text-muted-foreground font-jetbrains tracking-wide">
                        SOLVE THIS SIMPLE MATH PROBLEM TO PROVE YOU'RE NOT A BOT
                      </p>
                      <div className="p-6 cyber-card cyber-glow">
                        <p className="text-2xl font-bold mb-4 font-orbitron cyber-text-glow">
                          {captchaQuestion.num1} + {captchaQuestion.num2} = ?
                        </p>
                        <input
                          type="number"
                          value={captchaInput}
                          onChange={(e) => setCaptchaInput(e.target.value)}
                          className="w-20 p-2 text-center border cyber-border rounded-md bg-background font-jetbrains text-primary"
                          placeholder="?"
                        />
                      </div>
                      <Button
                        onClick={handleCaptchaSubmit}
                        size="lg"
                        disabled={!captchaInput}
                        className="neon-button font-jetbrains"
                      >
                        SUBMIT ANSWER
                      </Button>
                    </div>
                  )}

                  {/* Step 4: Biometric Verification */}
                  {currentStepIndex === 3 && (
                    <div className="text-center space-y-4 animate-fade-in">
                      <p className="text-muted-foreground font-jetbrains tracking-wide">
                        USE YOUR CAMERA FOR FACE VERIFICATION WITH LIVENESS
                        DETECTION
                      </p>

                      {!faceVerificationStarted ? (
                        <Button
                          onClick={startFaceVerification}
                          size="lg"
                          className="neon-button font-jetbrains"
                        >
                          <Camera className="w-4 h-4 mr-2" />
                          START FACE VERIFICATION
                        </Button>
                      ) : (
                        <div className="space-y-4">
                          <div className="relative">
                            <video
                              ref={videoRef}
                              autoPlay
                              playsInline
                              className="w-full max-w-md mx-auto rounded-lg cyber-border cyber-glow"
                            />
                            <canvas
                              ref={canvasRef}
                              style={{ display: "none" }}
                            />
                          </div>
                          <Button
                            onClick={captureFaceImage}
                            size="lg"
                            className="neon-button font-jetbrains"
                          >
                            CAPTURE & VERIFY
                          </Button>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Step 5: Mint NFT */}
                  {currentStepIndex === 4 && (
                    <div className="text-center space-y-4 animate-fade-in">
                      <p className="text-muted-foreground font-jetbrains tracking-wide">
                        MINT YOUR SOULBOUND VERIFICATION NFT TO COMPLETE THE
                        PROCESS
                      </p>
                      <div className="p-4 cyber-card border-green-500/50 bg-green-500/10 cyber-glow">
                        <CheckCircle className="w-8 h-8 text-green-500 mx-auto mb-2 animate-bounce-glow" />
                        <p className="text-green-400 font-semibold font-jetbrains">
                          ALL VERIFICATION STEPS COMPLETED!
                        </p>
                      </div>
                      <Button
                        onClick={handleMintVerificationNFT}
                        size="lg"
                        disabled={isLoading}
                        className="neon-button font-jetbrains"
                      >
                        {isLoading ? (
                          <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        ) : null}
                        MINT VERIFICATION NFT
                      </Button>
                    </div>
                  )}

                  {/* Completed State */}
                  {isVerified && (
                    <div className="text-center space-y-6 animate-scale-in">
                      <div className="p-6 cyber-card border-green-500/50 bg-green-500/10 cyber-glow-strong">
                        <CheckCircle className="w-12 h-12 text-green-500 mx-auto mb-4 animate-bounce-glow" />
                        <h3 className="text-xl font-semibold text-green-400 mb-2 font-orbitron cyber-text-glow">
                          VERIFICATION COMPLETE!
                        </h3>
                        <p className="text-green-400 font-jetbrains mb-4">
                          YOU ARE NOW A VERIFIED HUMAN ON HUMANSEAL
                        </p>

                        {/* Display the verification NFT card */}
                        <div className="my-8">
                          <h4 className="text-lg font-semibold text-primary mb-4 font-orbitron">
                            YOUR VERIFICATION NFT
                          </h4>
                          <VerificationNFTCard
                            isVerified={isVerified}
                            tokenId="1337"
                            walletAddress={address}
                          />
                        </div>
                      </div>

                      <Button
                        asChild
                        size="lg"
                        className="neon-button font-jetbrains"
                      >
                        <Link to="/protect">
                          ACTIVATE PROTECTION
                          <ArrowRight className="w-4 h-4 ml-2" />
                        </Link>
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
