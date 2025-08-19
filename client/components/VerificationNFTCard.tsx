import React, { useEffect } from "react";
import { Shield } from "lucide-react";

interface VerificationNFTCardProps {
  isVerified: boolean;
  tokenId?: string;
  walletAddress?: string;
}

export default function VerificationNFTCard({
  isVerified,
  tokenId,
  walletAddress,
}: VerificationNFTCardProps) {
  useEffect(() => {
    // Check if CSS.registerProperty is supported
    if (
      typeof window !== "undefined" &&
      typeof window.CSS !== "undefined" &&
      typeof window.CSS.registerProperty === "function"
    ) {
      console.log("CSS.registerProperty supported 🎉");
      document.body.style.setProperty("--supported", "1");
      document.body.classList.add("registerProperty-supported");
    } else {
      console.log("CSS.registerProperty not supported ❌");
      document.body.style.setProperty("--not-supported", "1");
      document.body.classList.add("registerProperty-not-supported");
    }
  }, []);

  if (!isVerified) {
    return null;
  }

  return (
    <div className="nft-card-wrapper">
      <div className="nft-card group">
        <div className="nft-glow"></div>
        <div className="nft-card-content scan-lines">
          <div className="nft-badge">VERIFIED</div>
          <div className="flex items-center justify-center mb-3">
            <Shield className="w-8 h-8 text-primary mr-2" />
            <div className="nft-title">HUMAN SEAL</div>
          </div>
          <div className="nft-subtitle">VERIFIED HUMAN NFT</div>
          {tokenId && <div className="nft-token-id">#{tokenId}</div>}
          {walletAddress && (
            <div className="nft-address">
              {walletAddress.slice(0, 6)}...{walletAddress.slice(-4)}
            </div>
          )}
        </div>
      </div>

      <style
        dangerouslySetInnerHTML={{
          __html: `
          .nft-card-wrapper {
            display: flex;
            justify-content: center;
            align-items: center;
            font-family: 'Orbitron', 'JetBrains Mono', monospace;
          }

          .nft-card {
            width: 300px;
            aspect-ratio: 1.5/1;
            position: relative;
            border-radius: 16px;
            cursor: pointer;
            transition: all 0.3s ease;
          }

          .nft-card:hover {
            transform: scale(1.05);
          }

          .nft-card:hover .nft-card-content {
            background: linear-gradient(135deg, 
              hsl(220 27% 8%) 0%, 
              hsl(180 100% 50% / 0.1) 50%, 
              hsl(220 27% 8%) 100%);
            box-shadow: 0 0 30px hsl(180 100% 50% / 0.3);
          }

          .nft-card:hover .nft-glow {
            opacity: 1;
            transform: scale(1.2);
          }

          .nft-glow {
            position: absolute;
            top: -10px;
            left: -10px;
            right: -10px;
            bottom: -10px;
            background: linear-gradient(
              45deg,
              hsl(180 100% 50%) 0%,
              hsl(240 100% 60%) 25%,
              hsl(270 100% 60%) 50%,
              hsl(330 100% 60%) 75%,
              hsl(180 100% 50%) 100%
            );
            background-size: 400% 400%;
            border-radius: 20px;
            opacity: 0.6;
            filter: blur(15px);
            animation: rainbow-glow 4s ease-in-out infinite;
            z-index: -1;
            transition: all 0.3s ease;
          }

          @keyframes rainbow-glow {
            0%, 100% {
              background-position: 0% 50%;
            }
            50% {
              background-position: 100% 50%;
            }
          }

          .nft-card-content {
            position: relative;
            width: 100%;
            height: 100%;
            background: linear-gradient(135deg, 
              hsl(220 27% 6%) 0%, 
              hsl(220 27% 8%) 100%);
            border: 2px solid hsl(180 50% 20%);
            border-radius: 14px;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            padding: 20px;
            text-align: center;
            color: hsl(180 100% 90%);
            box-shadow: 
              0 0 20px hsl(180 100% 50% / 0.1),
              inset 0 0 20px hsl(180 100% 50% / 0.05);
            transition: all 0.3s ease;
            z-index: 1;
          }

          .nft-badge {
            display: inline-block;
            padding: 4px 12px;
            border-radius: 6px;
            background: linear-gradient(135deg, hsl(180 100% 50%), hsl(240 100% 60%));
            color: hsl(220 27% 4%);
            font-weight: 900;
            font-size: 10px;
            letter-spacing: 1px;
            margin-bottom: 12px;
            box-shadow: 0 0 10px hsl(180 100% 50% / 0.5);
          }

          .nft-title {
            font-size: 18px;
            font-weight: 700;
            color: hsl(180 100% 50%);
            text-shadow: 0 0 10px hsl(180 100% 50% / 0.5);
            letter-spacing: 2px;
          }

          .nft-subtitle {
            font-size: 12px;
            font-weight: 600;
            color: hsl(180 100% 70%);
            margin-bottom: 8px;
            letter-spacing: 1px;
          }

          .nft-token-id {
            font-family: 'JetBrains Mono', monospace;
            font-size: 11px;
            color: hsl(240 100% 60%);
            margin-top: 8px;
            opacity: 0.8;
          }

          .nft-address {
            font-family: 'JetBrains Mono', monospace;
            font-size: 10px;
            color: hsl(180 30% 60%);
            margin-top: 4px;
            opacity: 0.7;
          }

          @media (max-width: 640px) {
            .nft-card {
              width: 250px;
            }
            
            .nft-title {
              font-size: 16px;
            }
            
            .nft-subtitle {
              font-size: 11px;
            }
          }
        `,
        }}
      />
    </div>
  );
}
