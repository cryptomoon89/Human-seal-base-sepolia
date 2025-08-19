import React from "react";
import { CheckCircle, Shield } from "lucide-react";
import { Badge } from "./ui/badge";

interface VerificationBadgeProps {
  isVerified: boolean;
  variant?: "default" | "compact" | "detailed";
  showIcon?: boolean;
  animated?: boolean;
}

export default function VerificationBadge({
  isVerified,
  variant = "default",
  showIcon = true,
  animated = true,
}: VerificationBadgeProps) {
  if (!isVerified) {
    return null;
  }

  const baseClasses = `
    bg-gradient-to-r from-primary to-accent 
    text-background 
    font-jetbrains 
    tracking-wide 
    border-none
    ${animated ? "cyber-glow animate-pulse" : "cyber-glow"}
  `;

  switch (variant) {
    case "compact":
      return (
        <Badge className={`${baseClasses} text-xs px-2 py-1`}>
          {showIcon && <CheckCircle className="w-3 h-3 mr-1" />}
          VERIFIED
        </Badge>
      );

    case "detailed":
      return (
        <div className="flex items-center space-x-2">
          <Badge className={`${baseClasses} text-sm px-3 py-1.5`}>
            {showIcon && <Shield className="w-4 h-4 mr-2" />}
            VERIFIED HUMAN
          </Badge>
          <div className="text-xs text-green-400 font-jetbrains">
            ✓ Authenticated
          </div>
        </div>
      );

    default:
      return (
        <Badge className={`${baseClasses} text-sm px-3 py-1.5`}>
          {showIcon && <CheckCircle className="w-4 h-4 mr-2" />}
          VERIFIED HUMAN
        </Badge>
      );
  }
}
