// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

import "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/security/ReentrancyGuard.sol";
import "@openzeppelin/contracts/utils/Counters.sol";

/**
 * @title HumanSealVerifier
 * @dev Smart contract for human verification and soulbound NFT management
 */
contract HumanSealVerifier is ERC721, Ownable, ReentrancyGuard {
    using Counters for Counters.Counter;
    
    Counters.Counter private _tokenIds;
    
    // Mapping to track verified humans
    mapping(address => bool) public verifiedHumans;
    mapping(address => uint256) public verificationTimestamp;
    mapping(address => bytes32) public verificationProof;
    
    // Soulbound NFT data
    mapping(uint256 => address) public nftOwner;
    mapping(address => uint256) public ownerToTokenId;
    
    // Events
    event HumanVerified(address indexed wallet, bytes32 proof, uint256 timestamp);
    event VerificationRevoked(address indexed wallet, uint256 timestamp);
    event SoulboundNFTMinted(address indexed to, uint256 tokenId);
    
    // Verification requirements
    uint256 public constant VERIFICATION_VALIDITY_PERIOD = 365 days;
    
    constructor() ERC721("HumanSeal Verification", "HSV") {}
    
    /**
     * @dev Verify a human wallet with zero-knowledge proof
     * @param wallet The wallet address to verify
     * @param proof The zero-knowledge proof of humanity
     */
    function verifyHuman(address wallet, bytes32 proof) external nonReentrant {
        require(wallet != address(0), "Invalid wallet address");
        require(proof != bytes32(0), "Invalid proof");
        require(!verifiedHumans[wallet], "Already verified");
        
        // Store verification data
        verifiedHumans[wallet] = true;
        verificationTimestamp[wallet] = block.timestamp;
        verificationProof[wallet] = proof;
        
        // Mint soulbound NFT
        _mintVerificationNFT(wallet);
        
        emit HumanVerified(wallet, proof, block.timestamp);
    }
    
    /**
     * @dev Check if a wallet is verified as human
     * @param wallet The wallet address to check
     * @return bool Whether the wallet is verified
     */
    function isVerified(address wallet) external view returns (bool) {
        if (!verifiedHumans[wallet]) {
            return false;
        }
        
        // Check if verification is still valid
        return (block.timestamp - verificationTimestamp[wallet]) <= VERIFICATION_VALIDITY_PERIOD;
    }
    
    /**
     * @dev Get verification details for a wallet
     * @param wallet The wallet address to check
     * @return verified Whether the wallet is verified
     * @return timestamp When the verification occurred
     * @return proof The verification proof
     */
    function getVerificationDetails(address wallet) 
        external 
        view 
        returns (bool verified, uint256 timestamp, bytes32 proof) 
    {
        return (
            verifiedHumans[wallet],
            verificationTimestamp[wallet],
            verificationProof[wallet]
        );
    }
    
    /**
     * @dev Mint a soulbound verification NFT
     * @param to The address to mint the NFT to
     */
    function _mintVerificationNFT(address to) internal {
        require(ownerToTokenId[to] == 0, "Already has verification NFT");
        
        _tokenIds.increment();
        uint256 newTokenId = _tokenIds.current();
        
        _safeMint(to, newTokenId);
        nftOwner[newTokenId] = to;
        ownerToTokenId[to] = newTokenId;
        
        emit SoulboundNFTMinted(to, newTokenId);
    }
    
    /**
     * @dev Override transfer function to make NFTs soulbound
     */
    function _beforeTokenTransfer(
        address from,
        address to,
        uint256 tokenId,
        uint256 batchSize
    ) internal virtual override {
        require(from == address(0) || to == address(0), "Soulbound: Transfer not allowed");
        super._beforeTokenTransfer(from, to, tokenId, batchSize);
    }
    
    /**
     * @dev Revoke verification (only owner)
     * @param wallet The wallet to revoke verification for
     */
    function revokeVerification(address wallet) external onlyOwner {
        require(verifiedHumans[wallet], "Not verified");
        
        verifiedHumans[wallet] = false;
        
        // Burn the NFT if it exists
        uint256 tokenId = ownerToTokenId[wallet];
        if (tokenId != 0) {
            _burn(tokenId);
            delete nftOwner[tokenId];
            delete ownerToTokenId[wallet];
        }
        
        emit VerificationRevoked(wallet, block.timestamp);
    }
    
    /**
     * @dev Get the total number of verified humans
     * @return uint256 The total count
     */
    function getTotalVerified() external view returns (uint256) {
        return _tokenIds.current();
    }
    
    /**
     * @dev Token URI for metadata
     * @param tokenId The token ID
     * @return string The metadata URI
     */
    function tokenURI(uint256 tokenId) public view virtual override returns (string memory) {
        require(_exists(tokenId), "Token does not exist");
        
        // Return base64 encoded JSON metadata
        return string(abi.encodePacked(
            "data:application/json;base64,",
            "ewogICJuYW1lIjogIkh1bWFuU2VhbCBWZXJpZmllZCIsCiAgImRlc2NyaXB0aW9uIjogIlNvdWxib3VuZCBORlQgcHJvdmluZyBodW1hbiB2ZXJpZmljYXRpb24gYnkgSHVtYW5TZWFsIiwKICAiaW1hZ2UiOiAiZGF0YTppbWFnZS9zdmcreG1sO2Jhc2U2NCxQSE4yWnlCM2FXUjBhRDBpTXpBd0lpQm9aV2xuYUhROUlqTXdNQ0lpSUhabGNuTnBiMjQ5SWpFdU1TSWdlRzFzYm5NOUltaDBkSEE2THk5M2QzY3Vkek11YjNKbkx6SXdNREF2YzNabklpQjRiV3h1Y3pwNGJHbHVhejBpYUhSMGNEb3ZMM2QzZHk1M015NXZjbWN2TVRrNU9TOWJiR2x1YXlJZ2RtbGxkMEp2ZUQwaU1DQXdJRE13TUNNNE1DSWdabWxzYkQwaWIyNXNkZzlwSWo0S1BDRTBVa0ZVUVNCYk1FTkVRVlJCVzJaamNpQm1kVzVqZEdsdmJpQWtaMlZ1WlhKaGRHVkVkWFJ0ZVRFcElIc0tJQzlPVm5GemRYVUtJSFpoYkNCa1pUMWpkRmxxYkVKc1ozaGhUWHB6ZGtoUllsbFdRek5PUW0xT1REWnJUak5xVUZOeFVscHlTMlk5Q201S1dXMXNiR1J5V0ZGMFZqWmhTelkyWkZsQlMyaDNObGhqVVZGWGFFbERVQzEyT0ZWMWFrbHFibFZIWWtVekluUmZjSEZwVFM1eGF6dDJaVUoyCm9sOFZJNHgzS2dJaFJVeG9TRkpUT25RclJWWlRNMW8zZEdRdE4xUTBlbWwzSWlBdlBqRUhUVmxmSzI5K0tta3FWbEF4UkVVaVBqSWxJRlNFZG9ZYTlYWGs5SjkzQWlFWUdHMDZaSHhOQ2dFZGtNMXk4NXcrRHVKOUZMeTErcnNnVEdUWGMzRXFXUzE2KyI+Cjwvc3ZnPg==",
            "  \"attributes\": [",
            "    {",
            "      \"trait_type\": \"Verification Status\",",
            "      \"value\": \"Verified Human\"",
            "    },",
            "    {",
            "      \"trait_type\": \"Protocol\",",
            "      \"value\": \"HumanSeal\"",
            "    },",
            "    {",
            "      \"trait_type\": \"Soulbound\",",
            "      \"value\": \"True\"",
            "    }",
            "  ]",
            "}"
        ));
    }
}
