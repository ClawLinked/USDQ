// SPDX-License-Identifier: MIT
pragma solidity ^0.8.17;


import { PaxosTokenV2 } from "../paxos-token-contracts/contracts/PaxosTokenV2.sol";

/**
 * @title USDQ Smart contract
 * @dev This contract is a {PaxosTokenV2-PaxosTokenV2} ERC20 token.
 * @custom:security-contact smart-contract-security@paxos.com
 */
contract USDQ is PaxosTokenV2 {
    /*
     * @dev Returns the name of the token.
     */
    function name() public view virtual override returns (string memory) {
        return "CHEQs Token";
    }

    /*
     * @dev Returns the symbol of the token.
     */
    function symbol() public view virtual override returns (string memory) {
        return "USDQ";
    }

    /*
     * @dev Returns the decimal count of the token.
     */
    function decimals() public view virtual override returns (uint8) {
        return 18;
    }
}
