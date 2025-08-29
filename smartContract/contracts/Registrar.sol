// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/access/AccessControl.sol";

contract Registrar is AccessControl {
    bytes32 public constant REGISTRAR_ROLE = keccak256("REGISTRAR_ROLE");

    struct Credential {
        string studentId;
        string studentName;
        string credentialType;
        string ipfsHash;  // TOR stored on IPFS
        bool valid;
    }

    // Mapping from credentialHash → Credential
    mapping(bytes32 => Credential) private credentials;

    event CredentialIssued(bytes32 indexed credentialHash, string studentId, string studentName, string credentialType, string ipfsHash);
    event CredentialRevoked(bytes32 indexed credentialHash);

    constructor(address admin) {
        // Deploying admin will set registrar(s)
        _grantRole(DEFAULT_ADMIN_ROLE, admin);
        _grantRole(REGISTRAR_ROLE, admin);  // ✅ deployer is also registrar

    }

    // --------------------
    // ROLE MANAGEMENT
    // --------------------
    function addRegistrar(address registrar) public onlyRole(DEFAULT_ADMIN_ROLE) {
        _grantRole(REGISTRAR_ROLE, registrar);
    }

    function removeRegistrar(address registrar) public onlyRole(DEFAULT_ADMIN_ROLE) {
        _revokeRole(REGISTRAR_ROLE, registrar);
    }

    // --------------------
    // CREDENTIAL MANAGEMENT
    // --------------------
    function issueCredential(string memory studentId, string memory studentName, string memory credentialType, string memory ipfsHash)
        public
        onlyRole(REGISTRAR_ROLE)
    {
        bytes32 credHash = keccak256(abi.encodePacked(studentId, credentialType, ipfsHash));
        require(!credentials[credHash].valid, "Credential already exists");

        credentials[credHash] = Credential(studentId, studentName, credentialType, ipfsHash, true);
        emit CredentialIssued(credHash, studentId, studentName, credentialType, ipfsHash);
    }

    function revokeCredential(string memory studentId, string memory credentialType, string memory ipfsHash)
        public
        onlyRole(REGISTRAR_ROLE)
    {
        bytes32 credHash = keccak256(abi.encodePacked(studentId, credentialType, ipfsHash));
        require(credentials[credHash].valid, "Credential not valid");

        credentials[credHash].valid = false;
        emit CredentialRevoked(credHash);
    }

    // --------------------
    // VIEW FUNCTIONS
    // --------------------
    function getCredential(string memory studentId, string memory credentialType, string memory ipfsHash)
        public
        view
        returns (string memory, string memory, string memory, string memory, bool)
    {
        bytes32 credHash = keccak256(abi.encodePacked(studentId, credentialType, ipfsHash));
        Credential memory cred = credentials[credHash];
        return (cred.studentId, cred.studentName, cred.credentialType, cred.ipfsHash, cred.valid);
    }
}
