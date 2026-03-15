// SPDX-License-Identifier: MIT
pragma solidity ^0.8.17;

import { SupplyControl } from "./SupplyControl.sol";

/**
 * @title BaseStorage
 * @notice The BaseStorage contract is a storage abstraction contract for the PaxosToken.
 * @custom:security-contact smart-contract-security@paxos.com
 */
contract BaseStorage {
    // ERC20 Basic data to capture balances and total supply.
    mapping(address => uint256) internal balances;
    uint256 internal totalSupply_;

    // Storage to keep track of allowances.
    mapping(address => mapping(address => uint256)) internal allowed;

    // Represents if the contact is paused or not.
    bool public paused;

    // Mapping to keep track of frozen addresses.
    mapping(address => bool) internal frozen;

    // Address of the supply control contract
    SupplyControl public supplyControl;

    // Storage gap: https://docs.openzeppelin.com/upgrades-plugins/1.x/writing-upgradeable#storage-gaps
    uint256[33] __gap_BaseStorage;
}
