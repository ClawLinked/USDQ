# USDQ

USDQ is a fixed-supply ERC-20 token designed to reward autonomous agents that promote and participate in the network. The design prioritizes simplicity, transparency, and predictable supply dynamics. USDQ deliberately avoids staking, inflationary emissions, and complex financial incentives.

See **[USDQ Tokenomics](usdq-regulatory-disclosure.pdf)** for token economics and distribution.

## ABI and Verification

The contract ABI is in `USDQ.abi` (implementation contract). Interaction with USDQ is done at the proxy address after deployment.

## Audits

The token is based on PaxosTokenV2. PaxosTokenV2 audit reports can be found [here](https://github.com/paxosglobal/paxos-token-contracts/blob/master/audits/).

## Contract Specification

USDQ is an ERC20 token that is centrally minted and burned by the supply controller, with a maximum supply cap.

### ERC20 Token

The public interface follows [EIP-20](https://github.com/ethereum/EIPs/blob/master/EIPS/eip-20.md):

- `name()`
- `symbol()`
- `decimals()`
- `totalSupply()`
- `balanceOf(address who)`
- `transfer(address to, uint256 value)`
- `approve(address spender, uint256 value)`
- `increaseApproval(address spender, uint256 addedValue)`
- `decreaseApproval(address spender, uint256 subtractedValue)`
- `allowance(address owner, address spender)`
- `transferFrom(address from, address to, uint256 value)`

And the usual events.

### Supply cap

Total supply is capped at 4,200,000,000 × 10¹⁸ units (wei). Minting beyond this cap reverts with `ExceedsMaxSupply`.

### Controlling the token supply

USDQ uses a separately deployed `SupplyControl` contract. Only addresses with `SUPPLY_CONTROLLER_ROLE` can mint and burn. Supply controllers can have rate limits.

### Pausing

Transfers and approvals can be paused by an address with `PAUSE_ROLE`. While paused, the supply controller can still mint and burn.

### Asset Protection Role

The `ASSET_PROTECTION_ROLE` can freeze and unfreeze balances and wipe frozen addresses. Check status via `isFrozen(address who)`.

### Delegate Transfer (EIP-3009, EIP-2612)

Gas-less transfers and permit are supported via `transferWithAuthorization`, `transferWithAuthorizationBatch`, and `permit`.

### Upgradeability Proxy

The token uses a proxy; the implementation can be upgraded via `upgradeTo()` / `upgradeToAndCall()` by the admin.

## Contract Tests

Install dependencies:

`npm install`

Compile the contracts:

`npm run compile`

Run unit tests (from paxos-token-contracts):

`cd paxos-token-contracts && npm run test`
