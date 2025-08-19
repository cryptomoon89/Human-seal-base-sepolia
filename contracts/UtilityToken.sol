// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/security/ReentrancyGuard.sol";

/**
 * @title HumanSealToken (HST)
 * @dev Utility token for HumanSeal protocol transactions and governance
 */
contract UtilityToken is ERC20, Ownable, ReentrancyGuard {
    
    // Token economics
    uint256 public constant TOTAL_SUPPLY = 1_000_000_000 * 10**18; // 1 billion tokens
    uint256 public constant FAUCET_AMOUNT = 100 * 10**18; // 100 tokens per faucet request
    uint256 public constant FAUCET_COOLDOWN = 1 days; // 24 hours between faucet requests
    
    // Faucet management
    mapping(address => uint256) public lastFaucetRequest;
    mapping(address => uint256) public totalFaucetReceived;
    
    // Protocol features
    mapping(address => bool) public protocolContracts; // Contracts that can burn tokens for fees
    uint256 public verificationFee = 10 * 10**18; // 10 HST to verify human
    uint256 public vaultCreationFee = 50 * 10**18; // 50 HST to create vault
    uint256 public recoveryFee = 25 * 10**18; // 25 HST for recovery operations
    
    // Events
    event FaucetUsed(address indexed user, uint256 amount, uint256 timestamp);
    event VerificationFeePaid(address indexed user, uint256 amount);
    event VaultCreationFeePaid(address indexed user, uint256 amount);
    event RecoveryFeePaid(address indexed user, uint256 amount);
    event ProtocolContractUpdated(address indexed contract, bool status);
    
    modifier onlyProtocolContract() {
        require(protocolContracts[msg.sender], "Not authorized protocol contract");
        _;
    }
    
    constructor() ERC20("HumanSeal Token", "HST") {
        // Mint total supply to owner
        _mint(owner(), TOTAL_SUPPLY);
    }
    
    /**
     * @dev Faucet function for testnet - gives free tokens to users
     */
    function faucet() external nonReentrant {
        require(
            block.timestamp >= lastFaucetRequest[msg.sender] + FAUCET_COOLDOWN,
            "Faucet cooldown not finished"
        );
        require(
            totalFaucetReceived[msg.sender] < 1000 * 10**18, // Max 1000 tokens per address
            "Faucet limit reached for this address"
        );
        
        lastFaucetRequest[msg.sender] = block.timestamp;
        totalFaucetReceived[msg.sender] += FAUCET_AMOUNT;
        
        _transfer(owner(), msg.sender, FAUCET_AMOUNT);
        
        emit FaucetUsed(msg.sender, FAUCET_AMOUNT, block.timestamp);
    }
    
    /**
     * @dev Pay verification fee
     */
    function payVerificationFee() external nonReentrant {
        require(balanceOf(msg.sender) >= verificationFee, "Insufficient balance");
        
        _burn(msg.sender, verificationFee);
        
        emit VerificationFeePaid(msg.sender, verificationFee);
    }
    
    /**
     * @dev Pay vault creation fee
     */
    function payVaultCreationFee() external nonReentrant {
        require(balanceOf(msg.sender) >= vaultCreationFee, "Insufficient balance");
        
        _burn(msg.sender, vaultCreationFee);
        
        emit VaultCreationFeePaid(msg.sender, vaultCreationFee);
    }
    
    /**
     * @dev Pay recovery fee
     */
    function payRecoveryFee() external nonReentrant {
        require(balanceOf(msg.sender) >= recoveryFee, "Insufficient balance");
        
        _burn(msg.sender, recoveryFee);
        
        emit RecoveryFeePaid(msg.sender, recoveryFee);
    }
    
    /**
     * @dev Burn tokens for protocol fees (only authorized contracts)
     */
    function burnForFees(address user, uint256 amount) external onlyProtocolContract {
        require(balanceOf(user) >= amount, "Insufficient balance");
        
        _burn(user, amount);
    }
    
    /**
     * @dev Set verification fee (only owner)
     */
    function setVerificationFee(uint256 _newFee) external onlyOwner {
        verificationFee = _newFee;
    }
    
    /**
     * @dev Set vault creation fee (only owner)
     */
    function setVaultCreationFee(uint256 _newFee) external onlyOwner {
        vaultCreationFee = _newFee;
    }
    
    /**
     * @dev Set recovery fee (only owner)
     */
    function setRecoveryFee(uint256 _newFee) external onlyOwner {
        recoveryFee = _newFee;
    }
    
    /**
     * @dev Add or remove protocol contract authorization
     */
    function setProtocolContract(address _contract, bool _status) external onlyOwner {
        protocolContracts[_contract] = _status;
        emit ProtocolContractUpdated(_contract, _status);
    }
    
    /**
     * @dev Get user faucet info
     */
    function getFaucetInfo(address user) external view returns (
        uint256 lastRequest,
        uint256 totalReceived,
        uint256 cooldownRemaining,
        bool canRequest
    ) {
        lastRequest = lastFaucetRequest[user];
        totalReceived = totalFaucetReceived[user];
        
        if (lastRequest == 0) {
            cooldownRemaining = 0;
            canRequest = true;
        } else {
            uint256 timePassed = block.timestamp - lastRequest;
            if (timePassed >= FAUCET_COOLDOWN) {
                cooldownRemaining = 0;
                canRequest = totalReceived < 1000 * 10**18;
            } else {
                cooldownRemaining = FAUCET_COOLDOWN - timePassed;
                canRequest = false;
            }
        }
    }
    
    /**
     * @dev Get all fee amounts
     */
    function getFees() external view returns (
        uint256 verification,
        uint256 vaultCreation,
        uint256 recovery
    ) {
        return (verificationFee, vaultCreationFee, recoveryFee);
    }
    
    /**
     * @dev Emergency withdrawal for owner (only for unclaimed faucet tokens)
     */
    function emergencyWithdraw() external onlyOwner {
        uint256 balance = balanceOf(owner());
        require(balance > 0, "No tokens to withdraw");
        
        _transfer(owner(), msg.sender, balance);
    }
}
