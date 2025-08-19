# HumanSeal Production Deployment Guide

This guide covers deploying HumanSeal to production on Base Sepolia testnet and preparing for mainnet launch.

## 🚀 Quick Deploy

### Prerequisites

1. **Node.js & pnpm**: Ensure you have Node.js 18+ and pnpm installed
2. **Wallet Setup**: Create a deployment wallet with Base Sepolia ETH
3. **Private Key**: Have your private key ready for contract deployment

### Environment Setup

```bash
# Clone and install dependencies
git clone https://github.com/humanseal/protocol
cd humanseal
pnpm install

# Set up environment variables
export PRIVATE_KEY="your_private_key_here"
export BASE_SEPOLIA_RPC="https://sepolia.base.org"
```

### Deploy Smart Contracts

```bash
# Deploy all contracts to Base Sepolia
node scripts/deploy.js

# Contracts will be deployed in this order:
# 1. UtilityToken (HST)
# 2. HumanSealVerifier
# 3. AntiDrainVault
```

### Deploy Frontend

```bash
# Build the frontend application
pnpm build

# Deploy to Netlify (recommended)
# Connect your Netlify account via MCP integration
# Or deploy to Vercel/other hosting provider
```

## 📋 Deployment Checklist

### Pre-Deployment

- [ ] All tests passing (`pnpm test`)
- [ ] TypeScript compilation successful (`pnpm typecheck`)
- [ ] Security audit completed
- [ ] Gas estimation reviewed
- [ ] Deployment wallet funded with sufficient ETH

### Smart Contract Deployment

- [ ] UtilityToken deployed and verified
- [ ] HumanSealVerifier deployed and verified
- [ ] AntiDrainVault deployed with correct HumanSealVerifier address
- [ ] Contract addresses updated in frontend config
- [ ] Initial HST tokens distributed to faucet

### Frontend Deployment

- [ ] Build process completed without errors
- [ ] Contract addresses correctly configured
- [ ] Base Sepolia network properly configured
- [ ] All environment variables set
- [ ] CDN/hosting configured

### Post-Deployment Testing

- [ ] Wallet connection working
- [ ] Human verification flow functional
- [ ] Protection vault creation working
- [ ] Emergency recovery accessible
- [ ] Token faucet operational
- [ ] All UI components responsive

## 🔧 Configuration

### Smart Contract Addresses

After deployment, update these addresses in `client/lib/web3.ts`:

```typescript
export const CONTRACT_ADDRESSES = {
  HUMAN_SEAL_VERIFIER: "0xYourDeployedAddress",
  ANTI_DRAIN_VAULT: "0xYourDeployedAddress",
  UTILITY_TOKEN: "0xYourDeployedAddress",
};
```

### Network Configuration

Ensure Base Sepolia network is properly configured:

```typescript
export const BASE_SEPOLIA_NETWORK = {
  chainId: "0x14a34", // 84532
  chainName: "Base Sepolia",
  nativeCurrency: {
    name: "Ethereum",
    symbol: "ETH",
    decimals: 18,
  },
  rpcUrls: ["https://sepolia.base.org"],
  blockExplorerUrls: ["https://sepolia-explorer.base.org"],
};
```

## 🛡️ Security Considerations

### Smart Contract Security

1. **Auditing**: All contracts should be audited before mainnet
2. **Upgradability**: Contracts use proxy pattern for upgrades
3. **Access Control**: Owner functions properly restricted
4. **Reentrancy**: All external calls protected
5. **Integer Overflow**: Using Solidity 0.8+ built-in protection

### Frontend Security

1. **HTTPS**: Always use HTTPS in production
2. **CSP Headers**: Configure Content Security Policy
3. **Input Validation**: All user inputs validated
4. **Secret Management**: Never expose private keys
5. **Error Handling**: Graceful error handling without information leakage

## 📊 Monitoring & Analytics

### Contract Events

Monitor these key events:

```solidity
// HumanSealVerifier
event HumanVerified(address indexed wallet, bytes32 proof, uint256 timestamp);
event VerificationRevoked(address indexed wallet, uint256 timestamp);

// AntiDrainVault
event EmergencyFreeze(address indexed vault, uint256 timestamp);
event SecureTransfer(address indexed vault, address indexed token, address indexed to, uint256 amount);

// UtilityToken
event FaucetUsed(address indexed user, uint256 amount, uint256 timestamp);
```

### Frontend Analytics

Track these metrics:

- Wallet connection rates
- Verification completion rates
- Protection activation rates
- Emergency recovery usage
- Token faucet requests

## 🚨 Emergency Procedures

### Contract Emergency

1. **Pause Protocol**: Use emergency pause functions
2. **Notify Users**: Display emergency banner
3. **Asset Recovery**: Guide users through manual recovery
4. **Investigation**: Analyze incident and prepare fix
5. **Upgrade**: Deploy fixes through proxy upgrade

### Frontend Emergency

1. **Rollback**: Deploy previous working version
2. **Maintenance Mode**: Display maintenance page
3. **User Communication**: Update status page and social media
4. **Fix & Redeploy**: Resolve issues and redeploy

## 🔄 Upgrade Process

### Smart Contract Upgrades

1. **Develop Fix**: Create upgraded contract version
2. **Test**: Comprehensive testing on testnet
3. **Audit**: Security review of changes
4. **Timelock**: Queue upgrade with timelock delay
5. **Execute**: Perform upgrade during maintenance window
6. **Verify**: Confirm upgrade successful

### Frontend Updates

1. **Feature Branch**: Develop updates in feature branch
2. **Staging**: Deploy to staging environment
3. **Testing**: QA testing and user acceptance
4. **Production**: Deploy to production with rollback plan

## 🌐 Mainnet Migration

### Preparation Steps

1. **Final Audit**: Complete security audit
2. **Gas Optimization**: Optimize contract gas usage
3. **Mainnet Testing**: Test on mainnet fork
4. **Legal Review**: Ensure regulatory compliance
5. **Community Notice**: Announce mainnet launch

### Migration Process

1. **Deploy Contracts**: Deploy to Base mainnet
2. **Liquidity Setup**: Initialize token liquidity
3. **Frontend Update**: Point to mainnet contracts
4. **User Migration**: Guide testnet users to mainnet
5. **Monitor**: Close monitoring for first 48 hours

## 📞 Support

### Technical Issues

- **GitHub Issues**: Report bugs and feature requests
- **Discord**: Real-time community support
- **Documentation**: Comprehensive guides and API docs

### Emergency Contact

- **Email**: security@humanseal.xyz
- **Discord**: @humanseal-team
- **Twitter**: @HumanSealHQ

## 📄 Legal & Compliance

### Terms of Service

- Users must accept terms before using protocol
- Clear disclaimer about testnet risks
- Data privacy and protection policies

### Regulatory Compliance

- KYC/AML considerations for mainnet
- Jurisdiction-specific legal requirements
- Token classification and securities law

---

## ⚡ One-Click Deploy Commands

```bash
# Complete deployment pipeline
./scripts/deploy-full.sh

# Deploy contracts only
./scripts/deploy-contracts.sh

# Deploy frontend only
./scripts/deploy-frontend.sh

# Verify contracts on explorer
./scripts/verify-contracts.sh
```

For questions or support, please refer to our documentation at https://docs.humanseal.xyz or join our Discord community.
