import React, { useState, useEffect } from "react";
import { Shield, Terminal, Lock, Eye, Zap } from "lucide-react";

interface IntroSequenceProps {
  onComplete: () => void;
}

export default function IntroSequence({ onComplete }: IntroSequenceProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [isComplete, setIsComplete] = useState(false);

  const steps = [
    {
      icon: Terminal,
      text: "INITIALIZING HUMANSEAL PROTOCOL...",
      subtext: "Loading security modules",
      duration: 2000,
    },
    {
      icon: Shield,
      text: "HUMAN VERIFICATION SYSTEM ONLINE",
      subtext: "Biometric scanners activated",
      duration: 2000,
    },
    {
      icon: Lock,
      text: "ANTI-DRAIN PROTECTION LOADED",
      subtext: "Smart contract vault ready",
      duration: 2000,
    },
    {
      icon: Eye,
      text: "THREAT DETECTION ACTIVE",
      subtext: "Monitoring wallet security",
      duration: 2000,
    },
    {
      icon: Zap,
      text: "EMERGENCY RECOVERY STANDBY",
      subtext: "Recovery protocols initialized",
      duration: 2000,
    },
  ];

  useEffect(() => {
    const timer = setTimeout(() => {
      if (currentStep < steps.length - 1) {
        setCurrentStep(currentStep + 1);
      } else {
        setIsComplete(true);
        setTimeout(() => {
          onComplete();
        }, 1000);
      }
    }, steps[currentStep]?.duration || 2000);

    return () => clearTimeout(timer);
  }, [currentStep, onComplete, steps]);

  const currentStepData = steps[currentStep];
  const IconComponent = currentStepData?.icon;

  return (
    <div className="fixed inset-0 z-50 bg-background flex items-center justify-center">
      {/* Background particles */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(9)].map((_, i) => (
          <div key={i} className="particle" />
        ))}
      </div>

      {/* Matrix background effect */}
      <div className="absolute inset-0 matrix-bg opacity-20" />

      {/* Scan lines */}
      <div className="absolute inset-0 scan-lines opacity-30" />

      {/* Main content */}
      <div className="relative z-10 text-center space-y-8 animate-fade-in">
        {/* Logo area */}
        <div className="space-y-4">
          <div className="relative">
            <div className="w-32 h-32 mx-auto bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center cyber-glow-strong animate-bounce-glow">
              <Shield className="w-16 h-16 text-background" />
            </div>

            {/* Rotating rings around logo */}
            <div className="absolute inset-0 w-32 h-32 mx-auto">
              <div
                className="absolute inset-0 border-2 border-primary/30 rounded-full animate-spin"
                style={{ animationDuration: "8s" }}
              />
              <div
                className="absolute inset-2 border border-accent/30 rounded-full animate-spin"
                style={{
                  animationDuration: "6s",
                  animationDirection: "reverse",
                }}
              />
              <div
                className="absolute inset-4 border border-cyber-purple/30 rounded-full animate-spin"
                style={{ animationDuration: "4s" }}
              />
            </div>
          </div>

          <div className="space-y-2">
            <h1 className="text-6xl font-bold font-orbitron cyber-text-glow bg-gradient-to-r from-primary via-accent to-cyber-purple bg-clip-text text-transparent">
              HUMANSEAL
            </h1>
            <p className="text-lg text-muted-foreground font-jetbrains tracking-wider">
              PROTECTING WALLETS • EMPOWERING HUMANS
            </p>
          </div>
        </div>

        {/* Current step display */}
        <div className="space-y-6">
          {/* Step indicator */}
          <div className="flex justify-center space-x-2">
            {steps.map((_, index) => (
              <div
                key={index}
                className={`w-3 h-3 rounded-full transition-all duration-500 ${
                  index <= currentStep
                    ? "bg-primary cyber-glow"
                    : "bg-muted-foreground/30"
                }`}
              />
            ))}
          </div>

          {/* Current step content */}
          <div className="space-y-4 min-h-[120px] flex flex-col justify-center">
            <div className="flex items-center justify-center space-x-4">
              {IconComponent && (
                <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center border border-primary/50 cyber-glow animate-pulse">
                  <IconComponent className="w-6 h-6 text-primary" />
                </div>
              )}

              <div className="text-left">
                <div className="text-xl font-semibold text-primary font-jetbrains tracking-wide animate-typing overflow-hidden whitespace-nowrap">
                  {currentStepData?.text}
                </div>
                <div className="text-sm text-muted-foreground animate-fade-in-delay">
                  {currentStepData?.subtext}
                </div>
              </div>
            </div>

            {/* Progress bar */}
            <div className="w-96 mx-auto">
              <div className="h-1 bg-muted rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-primary to-accent rounded-full transition-all duration-500 cyber-glow"
                  style={{
                    width: `${((currentStep + 1) / steps.length) * 100}%`,
                  }}
                />
              </div>
              <div className="flex justify-between text-xs text-muted-foreground mt-2 font-jetbrains">
                <span>INITIALIZING</span>
                <span>
                  {Math.round(((currentStep + 1) / steps.length) * 100)}%
                </span>
                <span>READY</span>
              </div>
            </div>
          </div>
        </div>

        {/* Loading indicator */}
        <div className="flex items-center justify-center space-x-2">
          <div className="flex space-x-1">
            {[...Array(3)].map((_, i) => (
              <div
                key={i}
                className="w-2 h-2 bg-primary rounded-full animate-pulse"
                style={{
                  animationDelay: `${i * 0.2}s`,
                  animationDuration: "1s",
                }}
              />
            ))}
          </div>
          <span className="text-sm text-muted-foreground font-jetbrains ml-3">
            LOADING SECURITY PROTOCOLS
          </span>
        </div>

        {/* System status */}
        <div className="absolute bottom-8 left-8 right-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-xs font-jetbrains">
            <div className="space-y-1">
              <div className="text-muted-foreground">NETWORK</div>
              <div className="text-primary">BASE SEPOLIA</div>
            </div>
            <div className="space-y-1">
              <div className="text-muted-foreground">SECURITY</div>
              <div className="text-green-400">OPTIMAL</div>
            </div>
            <div className="space-y-1">
              <div className="text-muted-foreground">CONTRACTS</div>
              <div className="text-primary">DEPLOYED</div>
            </div>
            <div className="space-y-1">
              <div className="text-muted-foreground">STATUS</div>
              <div className="text-primary">
                {isComplete ? "READY" : "LOADING"}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Holographic overlay */}
      <div className="absolute inset-0 holographic opacity-10 pointer-events-none" />
    </div>
  );
}
