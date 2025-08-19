import { lazy } from "react";

// Lazy load heavy components for better performance
export const LazyVerify = lazy(() => import("../pages/Verify"));
export const LazyProtect = lazy(() => import("../pages/Protect"));
export const LazyRecover = lazy(() => import("../pages/Recover"));
export const LazyDocs = lazy(() => import("../pages/Docs"));
export const LazyVerificationNFTCard = lazy(
  () => import("./VerificationNFTCard"),
);

// Loading component with cyber theme
export const CyberLoading = () => (
  <div className="min-h-screen bg-background flex items-center justify-center">
    <div className="text-center space-y-6">
      <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center cyber-glow animate-bounce-glow mx-auto">
        <div className="w-8 h-8 border-2 border-background border-t-transparent rounded-full animate-spin" />
      </div>
      <div className="space-y-2">
        <h3 className="text-xl font-orbitron cyber-text-glow text-primary">
          LOADING
        </h3>
        <p className="text-sm text-muted-foreground font-jetbrains tracking-wider">
          INITIALIZING SECURE PROTOCOLS
        </p>
      </div>
    </div>
  </div>
);
