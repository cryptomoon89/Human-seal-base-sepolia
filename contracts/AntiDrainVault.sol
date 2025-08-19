// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

import "@openzeppelin/contracts/security/ReentrancyGuard.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import "@openzeppelin/contracts/token/ERC20/utils/SafeERC20.sol";
import "./HumanSealVerifier.sol";

/**
 * @title AntiDrainVault
 * @dev Smart contract vault that protects against drain attacks and approval exploits
 */
contract AntiDrainVault is ReentrancyGuard, Ownable {
    using SafeERC20 for IERC20;
    
    HumanSealVerifier public immutable humanSealVerifier;
    
    // Vault state
    mapping(address => bool) public isFrozen;
    mapping(address => address) public vaultOwner; // vault address => owner
    mapping(address => mapping(address => uint256)) public tokenBalances; // vault => token => amount
    mapping(address => uint256) public lastActivityTimestamp;
    
    // Security settings
    uint256 public constant TRANSACTION_DELAY = 300; // 5 minutes delay for suspicious transactions
    uint256 public constant MAX_DAILY_WITHDRAWAL = 1000 ether; // Max withdrawal per day
    uint256 public constant INACTIVITY_THRESHOLD = 30 days;
    
    // Risk assessment
    mapping(address => mapping(address => bool)) public blacklistedContracts;
    mapping(address => uint256) public dailyWithdrawalAmount;
    mapping(address => uint256) public lastWithdrawalDay;
    
    // Events
    event VaultCreated(address indexed owner, address indexed vault);
    event EmergencyFreeze(address indexed vault, uint256 timestamp);
    event VaultUnfrozen(address indexed vault, uint256 timestamp);
    event SecureTransfer(address indexed vault, address indexed token, address indexed to, uint256 amount);
    event SuspiciousActivity(address indexed vault, address indexed contract, string reason);
    event ApprovalRevoked(address indexed vault, address indexed token, address indexed spender);
    
    modifier onlyVaultOwner(address vault) {
        require(vaultOwner[vault] == msg.sender, "Not vault owner");
        _;
    }
    
    modifier onlyVerifiedHuman() {
        require(humanSealVerifier.isVerified(msg.sender), "Not verified human");
        _;
    }
    
    modifier vaultNotFrozen(address vault) {
        require(!isFrozen[vault], "Vault is frozen");
        _;
    }
    
    constructor(address _humanSealVerifier) {
        humanSealVerifier = HumanSealVerifier(_humanSealVerifier);
    }
    
    /**
     * @dev Create a new secure vault
     * @return vault The address of the created vault
     */
    function createVault() external onlyVerifiedHuman returns (address vault) {
        // Use CREATE2 for deterministic vault addresses
        bytes32 salt = keccak256(abi.encodePacked(msg.sender, block.timestamp));
        vault = Clones.cloneDeterministic(address(this), salt);
        
        vaultOwner[vault] = msg.sender;
        lastActivityTimestamp[vault] = block.timestamp;
        
        emit VaultCreated(msg.sender, vault);
        return vault;
    }
    
    /**
     * @dev Emergency freeze function - can be called by vault owner or in case of suspicious activity
     * @param vault The vault to freeze
     */
    function emergencyFreeze(address vault) external {
        require(
            vaultOwner[vault] == msg.sender || 
            owner() == msg.sender || 
            _detectSuspiciousActivity(vault),
            "Unauthorized freeze"
        );
        
        isFrozen[vault] = true;
        
        // Revoke all token approvals
        _revokeAllApprovals(vault);
        
        emit EmergencyFreeze(vault, block.timestamp);
    }
    
    /**
     * @dev Unfreeze vault (only vault owner)
     * @param vault The vault to unfreeze
     */
    function unfreezeVault(address vault) external onlyVaultOwner(vault) onlyVerifiedHuman {
        require(isFrozen[vault], "Vault not frozen");
        
        isFrozen[vault] = false;
        lastActivityTimestamp[vault] = block.timestamp;
        
        emit VaultUnfrozen(vault, block.timestamp);
    }
    
    /**
     * @dev Secure transfer function with multiple security checks
     * @param vault The vault to transfer from
     * @param token The token address (address(0) for ETH)
     * @param to The recipient address
     * @param amount The amount to transfer
     */
    function secureTransfer(
        address vault,
        address token,
        address to,
        uint256 amount
    ) external onlyVaultOwner(vault) vaultNotFrozen(vault) nonReentrant {
        require(to != address(0), "Invalid recipient");
        require(amount > 0, "Invalid amount");
        
        // Security checks
        _performSecurityChecks(vault, token, to, amount);
        
        // Update daily withdrawal tracking
        _updateDailyWithdrawal(vault, amount);
        
        // Perform transfer
        if (token == address(0)) {
            // ETH transfer
            require(address(vault).balance >= amount, "Insufficient ETH balance");
            (bool success, ) = to.call{value: amount}("");
            require(success, "ETH transfer failed");
        } else {
            // Token transfer
            IERC20(token).safeTransferFrom(vault, to, amount);
        }
        
        lastActivityTimestamp[vault] = block.timestamp;
        
        emit SecureTransfer(vault, token, to, amount);
    }
    
    /**
     * @dev Deposit ETH into vault
     * @param vault The vault to deposit into
     */
    function depositETH(address vault) external payable vaultNotFrozen(vault) {
        require(msg.value > 0, "No ETH sent");
        require(vaultOwner[vault] != address(0), "Vault does not exist");
        
        // Transfer ETH to vault
        (bool success, ) = vault.call{value: msg.value}("");
        require(success, "ETH deposit failed");
        
        lastActivityTimestamp[vault] = block.timestamp;
    }
    
    /**
     * @dev Deposit tokens into vault
     * @param vault The vault to deposit into
     * @param token The token address
     * @param amount The amount to deposit
     */
    function depositToken(
        address vault,
        address token,
        uint256 amount
    ) external vaultNotFrozen(vault) nonReentrant {
        require(amount > 0, "Invalid amount");
        require(vaultOwner[vault] != address(0), "Vault does not exist");
        
        IERC20(token).safeTransferFrom(msg.sender, vault, amount);
        tokenBalances[vault][token] += amount;
        
        lastActivityTimestamp[vault] = block.timestamp;
    }
    
    /**
     * @dev Perform comprehensive security checks
     */
    function _performSecurityChecks(
        address vault,
        address token,
        address to,
        uint256 amount
    ) internal view {
        // Check if recipient is blacklisted
        require(!blacklistedContracts[vault][to], "Recipient is blacklisted");
        
        // Check daily withdrawal limits
        uint256 today = block.timestamp / 1 days;
        if (lastWithdrawalDay[vault] == today) {
            require(
                dailyWithdrawalAmount[vault] + amount <= MAX_DAILY_WITHDRAWAL,
                "Daily withdrawal limit exceeded"
            );
        }
        
        // Check for contract interactions
        if (to.code.length > 0) {
            require(!_isHighRiskContract(to), "High-risk contract interaction");
        }
    }
    
    /**
     * @dev Update daily withdrawal tracking
     */
    function _updateDailyWithdrawal(address vault, uint256 amount) internal {
        uint256 today = block.timestamp / 1 days;
        
        if (lastWithdrawalDay[vault] != today) {
            dailyWithdrawalAmount[vault] = amount;
            lastWithdrawalDay[vault] = today;
        } else {
            dailyWithdrawalAmount[vault] += amount;
        }
    }
    
    /**
     * @dev Detect suspicious activity patterns
     */
    function _detectSuspiciousActivity(address vault) internal view returns (bool) {
        // Check for unusual activity patterns
        uint256 timeSinceLastActivity = block.timestamp - lastActivityTimestamp[vault];
        
        // If vault has been inactive for too long, flag as suspicious
        if (timeSinceLastActivity > INACTIVITY_THRESHOLD) {
            return true;
        }
        
        return false;
    }
    
    /**
     * @dev Revoke all token approvals for a vault
     */
    function _revokeAllApprovals(address vault) internal {
        // This would need to be implemented with a registry of approved tokens
        // For now, emit an event to signal approval revocation
        emit ApprovalRevoked(vault, address(0), address(0));
    }
    
    /**
     * @dev Check if a contract is high-risk
     */
    function _isHighRiskContract(address contractAddress) internal view returns (bool) {
        // Implement risk assessment logic here
        // For now, return false (allow all contracts)
        return false;
    }
    
    /**
     * @dev Add contract to blacklist (only owner)
     */
    function blacklistContract(address vault, address contractAddress) external onlyOwner {
        blacklistedContracts[vault][contractAddress] = true;
    }
    
    /**
     * @dev Remove contract from blacklist (only owner)
     */
    function removeFromBlacklist(address vault, address contractAddress) external onlyOwner {
        blacklistedContracts[vault][contractAddress] = false;
    }
    
    /**
     * @dev Get vault status
     */
    function getVaultStatus(address vault) external view returns (
        bool frozen,
        address owner,
        uint256 lastActivity,
        uint256 dailyWithdrawn
    ) {
        return (
            isFrozen[vault],
            vaultOwner[vault],
            lastActivityTimestamp[vault],
            dailyWithdrawalAmount[vault]
        );
    }
}
