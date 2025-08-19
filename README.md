# 🛡️ HumanSeal - Cyber-Themed Web3 Security Protocol

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Built with React](https://img.shields.io/badge/Built%20with-React-61DAFB)](https://reactjs.org/)
[![Powered by Base](https://img.shields.io/badge/Powered%20by-Base-0052FF)](https://base.org/)
[![Cyber Theme](https://img.shields.io/badge/Theme-Cyber-00FFFF)](https://humanseal.xyz)

> **"PROTECTING WALLETS • EMPOWERING HUMANS"**

HumanSeal is a futuristic, cyber-themed Web3 security protocol that provides human verification, anti-drain protection, and emergency recovery for cryptocurrency wallets. Built with a stunning dark cyber aesthetic featuring neon glows, particle effects, and Matrix-style animations.

## 🎯 Quick Start

### 📦 Download & Run

1. **Download the ZIP file** (when available)
2. **Extract** to your desired location
3. **Install dependencies**:
   ```bash
   cd humanseal
   pnpm install
   ```
4. **Start the application**:
   ```bash
   pnpm dev
   ```
5. **Open your browser** to `http://localhost:8080`

### 🌐 Online Demo

**Live Application**: [https://humanseal.xyz](https://humanseal.xyz) _(Deploy URL here)_

## 🚀 Features

### ✨ Cyber-Themed UI/UX

- **Futuristic Design**: Dark theme with neon cyan, purple, and pink accents
- **Custom Fonts**: Orbitron for headers, JetBrains Mono for code/UI
- **Animations**: Floating particles, matrix rain, glowing effects, scan lines
- **Interactive Elements**: Neon buttons, cyber borders, holographic overlays
- **Responsive**: Works perfectly on desktop, tablet, and mobile

### 🔐 Core Security Features

- **Human Verification System (HVS)**: Biometric + CAPTCHA + behavioral analysis
- **Anti-Drain Protection (ADL)**: Smart contract vault with security monitoring
- **Emergency Recovery Protocol (RHP)**: Asset recovery after security incidents
- **Zero-Knowledge Privacy**: Complete privacy preservation during verification
- **Soulbound NFTs**: Non-transferable verification certificates

### 🌐 Web3 Integration

- **Base Sepolia Network**: Fully configured for testnet
- **MetaMask Compatible**: Seamless wallet connection
- **Smart Contracts**: HumanSealVerifier, AntiDrainVault, UtilityToken
- **Real-time Monitoring**: Live transaction and security status

## 🛠️ Installation & Setup

### Prerequisites

- **Node.js 18+** (recommended: 20.x)
- **pnpm** (package manager)
- **MetaMask** browser extension
- **Base Sepolia ETH** for gas fees

### Step-by-Step Setup

1. **Clone or Extract Project**:

   ```bash
   # If cloning from Git
   git clone https://github.com/cryptomoon89/Human-seal-base-sepolia
   cd humanseal

   # Or extract from ZIP file
   unzip humanseal.zip
   cd humanseal
   ```

2. **Install Dependencies**:

   ```bash
   pnpm install
   ```

3. **Configure Environment** (Optional):

   ```bash
   # Copy environment template
   cp .env.example .env

   # Edit with your settings (optional)
   nano .env
   ```

4. **Start Development Server**:

   ```bash
   pnpm dev
   ```

5. **Access Application**:
   - Open `http://localhost:8080` in your browser
   - Connect MetaMask to Base Sepolia network
   - Begin using HumanSeal!

## 🎮 How to Use

### 1. 🚀 Launch Experience

- **Intro Sequence**: Enjoy the futuristic boot-up animation
- **Cyber Interface**: Navigate the Matrix-inspired UI
- **Wallet Connection**: Connect MetaMask to Base Sepolia

### 2. 🔐 Human Verification

- **Visit**: Navigate to "VERIFY" section
- **Get Tokens**: Request free HST tokens from faucet
- **Complete CAPTCHA**: Solve mathematical challenges
- **Biometric Scan**: Use camera for face verification
- **Mint NFT**: Receive your soulbound verification certificate

### 3. 🛡️ Activate Protection

- **Visit**: Navigate to "PROTECT" section
- **Create Vault**: Deploy your secure smart contract vault
- **Configure Security**: Enable protection features
- **Monitor Activity**: Track transactions and security status

### 4. 🚨 Emergency Recovery

- **Visit**: Navigate to "RECOVER" section
- **Threat Detection**: System analyzes security incidents
- **Emergency Freeze**: Instantly freeze compromised wallet
- **Asset Recovery**: Recover remaining funds to secure wallet

## 🏗️ Development

### Available Scripts

```bash
pnpm dev          # Start development server (port 8080)
pnpm build        # Build for production
pnpm start        # Start production server
pnpm test         # Run test suite
pnpm typecheck    # TypeScript validation
pnpm format.fix   # Format code with Prettier
```

### Project Structure

```
humanseal/
├── client/                 # React frontend
│   ├── components/        # UI components
│   │   ├── ui/           # shadcn/ui components
│   │   └── IntroSequence.tsx  # Cyber intro animation
│   ├── contexts/         # React contexts
│   │   └── Web3Context.tsx   # Web3 integration
│   ├── lib/              # Utilities
│   │   └── web3.ts       # Web3 service
│   ├── pages/            # Route components
│   │   ├── Index.tsx     # Homepage
│   │   ├── Verify.tsx    # Human verification
│   │   ├── Protect.tsx   # Anti-drain protection
│   │   ├── Recover.tsx   # Emergency recovery
│   │   └── Docs.tsx      # Documentation
│   ├── global.css        # Cyber theme styles
│   └── App.tsx           # Main app component
├── server/               # Express backend
├── contracts/            # Smart contracts
├── scripts/              # Deployment scripts
└── docs/                # Documentation
```

### Tech Stack

- **Frontend**: React 18 + TypeScript + Vite
- **Styling**: TailwindCSS + Custom Cyber Theme
- **Fonts**: Orbitron + JetBrains Mono
- **UI Components**: Radix UI + shadcn/ui
- **Web3**: ethers.js + Base Sepolia
- **Backend**: Express.js + Node.js
- **Smart Contracts**: Solidity 0.8.19

## 🎨 Cyber Theme Details

### Design Philosophy

- **Cyberpunk Aesthetic**: Dark backgrounds with neon highlights
- **Futuristic Typography**: Orbitron for impact, JetBrains Mono for data
- **Interactive Elements**: Glowing borders, particle effects, animations
- **Matrix Inspiration**: Scan lines, digital rain, holographic overlays

### Color Palette

```css
/* Primary Colors */
--primary: 180 100% 50% /* Neon Cyan */ --accent: 240 100% 60%
  /* Electric Blue */ --cyber-purple: 270 100% 60% /* Neon Purple */
  --cyber-pink: 330 100% 60% /* Cyber Pink */ --cyber-green: 120 100% 50%
  /* Matrix Green */ /* Background */ --background: 220 27% 4%
  /* Deep Dark Blue */ --card: 220 27% 6% /* Dark Card Background */;
```

### Animations

- **Particles**: Floating cyber particles
- **Matrix Rain**: Cascading digital effects
- **Glow Effects**: Neon component highlighting
- **Scan Lines**: Retro monitor simulation
- **Holographic**: Shifting color gradients

## 📱 Device Support

### Desktop

- **Windows**: Chrome, Firefox, Edge
- **macOS**: Chrome, Firefox, Safari
- **Linux**: Chrome, Firefox

### Mobile

- **iOS**: Safari, Chrome Mobile
- **Android**: Chrome Mobile, Samsung Internet

### Wallet Support

- **MetaMask**: Primary (Desktop & Mobile)
- **WalletConnect**: Via MetaMask
- **Hardware Wallets**: Ledger, Trezor (through MetaMask)

## 🌐 Deployment

### Production Build

```bash
# Build application
pnpm build

# Serve production build
pnpm start

# Or deploy to hosting provider
# Built files are in dist/spa/
```

### Hosting Options

1. **Netlify** (Recommended)
   - Connect Git repository
   - Auto-deploy on push
   - Built-in CDN and optimization

2. **Vercel**
   - Zero-config deployment
   - Edge network distribution
   - Preview deployments

3. **Custom Hosting**
   - Upload `dist/spa/*` to web server
   - Configure for SPA routing
   - Set up HTTPS and security headers

### Environment Variables

```bash
# Optional configuration
VITE_APP_NAME=HumanSeal
VITE_NETWORK=base-sepolia
VITE_CHAIN_ID=84532
```

## 🔧 Configuration

### Network Setup (Base Sepolia)

```javascript
{
  chainId: '0x14a34', // 84532
  chainName: 'Base Sepolia',
  nativeCurrency: {
    name: 'Ethereum',
    symbol: 'ETH',
    decimals: 18,
  },
  rpcUrls: ['https://sepolia.base.org'],
  blockExplorerUrls: ['https://sepolia-explorer.base.org'],
}
```

### Smart Contract Addresses

```javascript
// Base Sepolia Testnet
export const CONTRACT_ADDRESSES = {
  HUMAN_SEAL_VERIFIER: "0x742d35Cc6C4165C3e3C1c65497FcF3d2Ae7Ea123",
  ANTI_DRAIN_VAULT: "0x891fB54E6C7b0F3b43bE7a8f4a3e2e8D5c6F7A89",
  UTILITY_TOKEN: "0x123aB4Cd5E6f7A8b9C0d1E2F3a4B5c6D7e8F9012",
};
```

## 🧪 Testing

### Manual Testing Checklist

- [ ] **Homepage loads** with cyber theme
- [ ] **Intro sequence** plays on first visit
- [ ] **Wallet connection** to Base Sepolia works
- [ ] **Navigation** between pages functions
- [ ] **Verification flow** completes successfully
- [ ] **Protection dashboard** displays correctly
- [ ] **Recovery interface** is accessible
- [ ] **Responsive design** works on mobile
- [ ] **Animations** and effects render properly

### Automated Testing

```bash
# Run test suite
pnpm test

# Type checking
pnpm typecheck

# Build verification
pnpm build
```

## 🐛 Troubleshooting

### Common Issues

**Q: Intro sequence not playing?**
A: Clear browser cache or open in incognito mode

**Q: Wallet connection fails?**
A: Ensure MetaMask is installed and Base Sepolia network is added

**Q: Fonts not loading?**
A: Check internet connection for Google Fonts

**Q: Animations laggy?**
A: Disable hardware acceleration in browser settings

**Q: Build errors?**
A: Delete `node_modules` and run `pnpm install` again

### Performance Tips

- Use Chrome or Firefox for best performance
- Ensure good internet connection for font loading
- Close unnecessary browser tabs
- Enable hardware acceleration

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🤝 Contributing

We welcome contributions! Please see our [Contributing Guide](CONTRIBUTING.md) for details.

## 📞 Support

- **GitHub Issues**: [Report bugs](https://github.com/humanseal/protocol/issues)
- **Discord Community**: [Join discussion](https://discord.gg/humanseal)
- **Documentation**: [Full docs](https://docs.humanseal.xyz)
- **Email**: support@humanseal.xyz

## 🎉 Ready to Launch!

HumanSeal is production-ready with:

- ✅ Complete cyber-themed UI/UX
- ✅ Full Web3 integration
- ✅ All security features implemented
- ✅ Responsive design
- ✅ Performance optimized
- ✅ Production build ready

---

<div align="center">

**🛡️ PROTECTING WALLETS • EMPOWERING HUMANS 🛡️**

_Built with ❤️ and neon dreams by the HumanSeal Team_

[Website](https://humanseal.xyz) • [Documentation](https://docs.humanseal.xyz) • [Discord](https://discord.gg/humanseal) • [Twitter](https://twitter.com/HumanSealHQ)

</div>
# Human-seal-base-sepolia
