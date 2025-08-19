import {
  Shield,
  Users,
  Lock,
  RefreshCw,
  CheckCircle,
  AlertTriangle,
  Eye,
  Zap,
  ArrowRight,
  Star,
  Globe,
  FileText,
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
import { Link } from "react-router-dom";
import { useWeb3 } from "../contexts/Web3Context";
import VerificationBadge from "../components/VerificationBadge";
import VerificationNFTCard from "../components/VerificationNFTCard";
import SEOHead from "../components/SEOHead";

export default function Index() {
  const {
    isConnected,
    address,
    connect,
    disconnect,
    isVerified,
    balance,
    utilityTokenBalance,
  } = useWeb3();

  const features = [
    {
      icon: CheckCircle,
      title: "Human Verification Stamp",
      description:
        "Get verified as a real human with our advanced biometric and behavioral analysis",
      badge: "Core Feature",
    },
    {
      icon: Shield,
      title: "Anti-Drain Protection",
      description:
        "Smart contract layer that prevents wallet draining and approval exploits",
      badge: "Security",
    },
    {
      icon: RefreshCw,
      title: "Recovery Protocol",
      description:
        "Emergency recovery system to restore your wallet after an attack",
      badge: "Recovery",
    },
    {
      icon: Lock,
      title: "Zero-Knowledge Privacy",
      description: "Maintain complete privacy while proving your humanity",
      badge: "Privacy",
    },
  ];

  const stats = [
    { label: "Wallets Protected", value: "12,847", icon: Shield },
    { label: "Attacks Prevented", value: "1,203", icon: AlertTriangle },
    { label: "Recovery Success", value: "98.7%", icon: RefreshCw },
    { label: "Verified Humans", value: "8,934", icon: Users },
  ];

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Background particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(9)].map((_, i) => (
          <div key={i} className="particle" />
        ))}
      </div>

      {/* Matrix background effect */}
      <div className="absolute inset-0 matrix-bg opacity-10" />

      {/* Header */}
      <header className="border-b border-border/50 backdrop-blur-md bg-card/80 sticky top-0 z-50 cyber-border">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between animate-slide-down">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center cyber-glow animate-pulse-slow">
              <Shield className="w-6 h-6 text-background" />
            </div>
            <div>
              <h1 className="text-2xl font-bold font-orbitron cyber-text-glow bg-gradient-to-r from-primary via-accent to-cyber-purple bg-clip-text text-transparent">
                HumanSeal
              </h1>
              <p className="text-xs text-muted-foreground font-jetbrains tracking-wider">
                PROTECTING WALLETS • EMPOWERING HUMANS
              </p>
            </div>
          </div>

          <nav className="hidden md:flex items-center space-x-6">
            <Link
              to="/verify"
              className="text-foreground hover:text-primary transition-all duration-300 hover:cyber-text-glow font-jetbrains tracking-wide"
            >
              VERIFY
            </Link>
            <Link
              to="/protect"
              className="text-foreground hover:text-primary transition-all duration-300 hover:cyber-text-glow font-jetbrains tracking-wide"
            >
              PROTECT
            </Link>
            <Link
              to="/recover"
              className="text-foreground hover:text-primary transition-all duration-300 hover:cyber-text-glow font-jetbrains tracking-wide"
            >
              RECOVER
            </Link>
            <Link
              to="/docs"
              className="text-foreground hover:text-primary transition-all duration-300 hover:cyber-text-glow font-jetbrains tracking-wide"
            >
              DOCS
            </Link>
          </nav>

          {isConnected ? (
            <div className="flex items-center space-x-3">
              <div className="hidden sm:flex flex-col items-end text-xs space-y-1">
                <Badge
                  variant="secondary"
                  className="font-jetbrains cyber-border"
                >
                  {address?.slice(0, 6)}...{address?.slice(-4)}
                </Badge>
                <VerificationBadge isVerified={isVerified} variant="compact" />
              </div>
              <Button
                size="sm"
                onClick={disconnect}
                className="neon-button font-jetbrains"
              >
                DISCONNECT
              </Button>
            </div>
          ) : (
            <Button
              onClick={connect}
              size="sm"
              className="neon-button font-jetbrains"
            >
              CONNECT WALLET
            </Button>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4 relative">
        <div className="container mx-auto text-center relative z-10">
          <Badge
            variant="secondary"
            className="mb-6 cyber-border cyber-glow animate-bounce-glow font-jetbrains"
          >
            <Star className="w-4 h-4 mr-2" />
            WEB3 SECURITY PROTOCOL
          </Badge>

          <h1 className="text-5xl md:text-8xl font-bold mb-6 font-orbitron cyber-text-glow bg-gradient-to-r from-primary via-accent to-cyber-purple bg-clip-text text-transparent animate-slide-up">
            VERIFY. PROTECT. RECOVER.
          </h1>

          <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto leading-relaxed font-jetbrains animate-fade-in-delay">
            THE ULTIMATE WEB3 SECURITY PROTOCOL THAT VERIFIES YOUR HUMANITY,
            PROTECTS AGAINST DRAIN ATTACKS, AND PROVIDES EMERGENCY RECOVERY FOR
            YOUR DIGITAL ASSETS.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12 animate-scale-in">
            <Button
              size="lg"
              className="text-lg px-8 py-6 neon-button font-jetbrains"
              asChild
            >
              <Link to="/verify">
                START VERIFICATION
                <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="text-lg px-8 py-6 cyber-border font-jetbrains"
            >
              <Eye className="w-5 h-5 mr-2" />
              WATCH DEMO
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {stats.map((stat, index) => (
              <Card
                key={index}
                className="cyber-card cyber-glow backdrop-blur-sm hover:cyber-glow-strong transition-all duration-500 animate-float group"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <CardContent className="p-6 text-center scan-lines">
                  <stat.icon className="w-8 h-8 text-primary mx-auto mb-3 group-hover:animate-bounce-glow transition-all duration-300" />
                  <div className="text-2xl font-bold text-foreground mb-1 font-orbitron cyber-text-glow">
                    {stat.value}
                  </div>
                  <div className="text-sm text-muted-foreground font-jetbrains tracking-wide">
                    {stat.label.toUpperCase()}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* NFT Showcase Section - Only show if verified */}
      {isConnected && isVerified && (
        <section className="py-20 px-4 relative">
          <div className="absolute inset-0 cyber-gradient opacity-10" />
          <div className="container mx-auto text-center relative z-10">
            <div className="mb-16 animate-slide-up">
              <h2 className="text-4xl md:text-5xl font-bold mb-4 font-orbitron cyber-text-glow bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                YOUR VERIFICATION NFT
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto font-jetbrains tracking-wide">
                YOUR SOULBOUND VERIFICATION CERTIFICATE PROVING YOUR HUMANITY
              </p>
            </div>

            <div className="flex justify-center animate-scale-in">
              <VerificationNFTCard
                isVerified={isVerified}
                tokenId="1337"
                walletAddress={address}
              />
            </div>
          </div>
        </section>
      )}

      {/* Features Section */}
      <section className="py-20 px-4 relative">
        <div className="absolute inset-0 holographic opacity-5" />
        <div className="container mx-auto relative z-10">
          <div className="text-center mb-16 animate-slide-up">
            <h2 className="text-4xl md:text-6xl font-bold mb-4 font-orbitron cyber-text-glow bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              COMPREHENSIVE PROTECTION
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto font-jetbrains tracking-wide">
              THREE-LAYER SECURITY SYSTEM DESIGNED TO KEEP YOUR ASSETS SAFE IN
              THE EVOLVING WEB3 LANDSCAPE
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <Card
                key={index}
                className="group cyber-card cyber-glow hover:cyber-glow-strong transition-all duration-500 backdrop-blur-sm animate-scale-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardHeader className="pb-4 scan-lines">
                  <div className="flex items-center justify-between mb-3">
                    <feature.icon className="w-8 h-8 text-primary group-hover:animate-bounce-glow transition-all duration-300" />
                    <Badge
                      variant="secondary"
                      className="text-xs cyber-border font-jetbrains"
                    >
                      {feature.badge.toUpperCase()}
                    </Badge>
                  </div>
                  <CardTitle className="text-lg font-orbitron">
                    {feature.title.toUpperCase()}
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-0">
                  <CardDescription className="text-muted-foreground leading-relaxed font-jetbrains">
                    {feature.description.toUpperCase()}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-4 relative">
        <div className="absolute inset-0 scan-lines opacity-20" />
        <div className="container mx-auto relative z-10">
          <div className="text-center mb-16 animate-slide-up">
            <h2 className="text-4xl md:text-6xl font-bold mb-4 font-orbitron cyber-text-glow bg-gradient-to-r from-accent to-cyber-purple bg-clip-text text-transparent">
              HOW HUMANSEAL WORKS
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto font-jetbrains tracking-wide">
              SIMPLE THREE-STEP PROCESS TO SECURE YOUR WEB3 IDENTITY AND ASSETS
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div
              className="text-center group animate-fade-in"
              style={{ animationDelay: "0.2s" }}
            >
              <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center mx-auto mb-6 cyber-glow group-hover:cyber-glow-strong group-hover:animate-bounce-glow transition-all duration-300">
                <CheckCircle className="w-8 h-8 text-background" />
              </div>
              <h3 className="text-xl font-semibold mb-4 font-orbitron cyber-text-glow">
                1. VERIFY YOUR HUMANITY
              </h3>
              <p className="text-muted-foreground leading-relaxed font-jetbrains">
                COMPLETE BIOMETRIC VERIFICATION AND BEHAVIORAL ANALYSIS TO PROVE
                YOU'RE A REAL HUMAN, NOT A BOT
              </p>
            </div>

            <div
              className="text-center group animate-fade-in"
              style={{ animationDelay: "0.4s" }}
            >
              <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center mx-auto mb-6 cyber-glow group-hover:cyber-glow-strong group-hover:animate-bounce-glow transition-all duration-300">
                <Shield className="w-8 h-8 text-background" />
              </div>
              <h3 className="text-xl font-semibold mb-4 font-orbitron cyber-text-glow">
                2. ACTIVATE PROTECTION
              </h3>
              <p className="text-muted-foreground leading-relaxed font-jetbrains">
                DEPLOY YOUR ANTIDRAIN VAULT AND ROUTE ALL TRANSACTIONS THROUGH
                OUR SECURE SMART CONTRACT LAYER
              </p>
            </div>

            <div
              className="text-center group animate-fade-in"
              style={{ animationDelay: "0.6s" }}
            >
              <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center mx-auto mb-6 cyber-glow group-hover:cyber-glow-strong group-hover:animate-bounce-glow transition-all duration-300">
                <Zap className="w-8 h-8 text-background" />
              </div>
              <h3 className="text-xl font-semibold mb-4 font-orbitron cyber-text-glow">
                3. STAY SECURE
              </h3>
              <p className="text-muted-foreground leading-relaxed font-jetbrains">
                MONITOR YOUR WALLET HEALTH AND USE EMERGENCY RECOVERY IF NEEDED.
                YOUR ASSETS ARE ALWAYS PROTECTED
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 relative">
        <div className="absolute inset-0 cyber-gradient opacity-20" />
        <div className="container mx-auto text-center relative z-10 animate-slide-up">
          <h2 className="text-4xl md:text-6xl font-bold mb-6 font-orbitron cyber-text-glow bg-gradient-to-r from-primary via-accent to-cyber-pink bg-clip-text text-transparent">
            READY TO SECURE YOUR WALLET?
          </h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto font-jetbrains tracking-wide">
            JOIN THOUSANDS OF USERS WHO TRUST HUMANSEAL TO PROTECT THEIR WEB3
            ASSETS
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-scale-in">
            <Button
              size="lg"
              className="text-lg px-8 py-6 neon-button font-jetbrains"
              asChild
            >
              <Link to="/verify">
                GET VERIFIED NOW
                <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="text-lg px-8 py-6 cyber-border font-jetbrains"
              asChild
            >
              <Link to="/docs">
                <FileText className="w-5 h-5 mr-2" />
                READ DOCUMENTATION
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t cyber-border py-12 px-4 bg-card/20 backdrop-blur-sm relative">
        <div className="absolute inset-0 scan-lines opacity-10" />
        <div className="container mx-auto relative z-10">
          <div className="grid md:grid-cols-4 gap-8 animate-fade-in">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center cyber-glow">
                  <Shield className="w-5 h-5 text-background" />
                </div>
                <span className="text-lg font-semibold font-orbitron cyber-text-glow">
                  HUMANSEAL
                </span>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed font-jetbrains">
                PROTECTING WALLETS, EMPOWERING HUMANS IN THE WEB3 ECOSYSTEM.
              </p>
            </div>

            <div>
              <h4 className="font-semibold mb-4 font-orbitron text-primary">
                PRODUCT
              </h4>
              <ul className="space-y-2 text-sm text-muted-foreground font-jetbrains">
                <li>
                  <Link
                    to="/verify"
                    className="hover:text-primary hover:cyber-text-glow transition-all duration-300"
                  >
                    VERIFICATION
                  </Link>
                </li>
                <li>
                  <Link
                    to="/protect"
                    className="hover:text-primary hover:cyber-text-glow transition-all duration-300"
                  >
                    PROTECTION
                  </Link>
                </li>
                <li>
                  <Link
                    to="/recover"
                    className="hover:text-primary hover:cyber-text-glow transition-all duration-300"
                  >
                    RECOVERY
                  </Link>
                </li>
                <li>
                  <Link
                    to="/docs"
                    className="hover:text-primary hover:cyber-text-glow transition-all duration-300"
                  >
                    DOCUMENTATION
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4 font-orbitron text-primary">
                RESOURCES
              </h4>
              <ul className="space-y-2 text-sm text-muted-foreground font-jetbrains">
                <li>
                  <a
                    href="#"
                    className="hover:text-primary hover:cyber-text-glow transition-all duration-300"
                  >
                    GITHUB
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-primary hover:cyber-text-glow transition-all duration-300"
                  >
                    WHITEPAPER
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-primary hover:cyber-text-glow transition-all duration-300"
                  >
                    SECURITY AUDIT
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-primary hover:cyber-text-glow transition-all duration-300"
                  >
                    BUG BOUNTY
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4 font-orbitron text-primary">
                NETWORK
              </h4>
              <div className="flex items-center space-x-2 mb-2">
                <Globe className="w-4 h-4 text-primary animate-pulse" />
                <span className="text-sm font-jetbrains">
                  BASE SEPOLIA TESTNET
                </span>
              </div>
              <Badge
                variant="secondary"
                className="text-xs cyber-border cyber-glow animate-pulse font-jetbrains"
              >
                LIVE & SECURE
              </Badge>
            </div>
          </div>

          <div className="border-t cyber-border mt-8 pt-8 text-center text-sm text-muted-foreground font-jetbrains">
            <p>
              &copy; 2024 HUMANSEAL. ALL RIGHTS RESERVED. BUILT ON BASE SEPOLIA.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
