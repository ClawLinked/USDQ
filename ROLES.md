# Contract Roles Summary

Summary of **roles** used in this contract system (PaxosTokenV2 + SupplyControl).

---

## **PaxosTokenV2** (token contract)

Uses **OpenZeppelin** `AccessControlDefaultAdminRulesUpgradeable` plus two custom roles from `PaxosBaseAbstract`:

| Role | Purpose |
|------|--------|
| **DEFAULT_ADMIN_ROLE** | Admin (from OpenZeppelin). Can reclaim tokens sent to the contract (`reclaimToken`) and set the supply control contract (`setSupplyControl`). Initial admin is `initialOwner` (with optional delay for role changes). |
| **PAUSE_ROLE** | Can call `pause()` and `unpause()` to stop or resume transfers. Granted to `pauser` at init. |
| **ASSET_PROTECTION_ROLE** | Can freeze/unfreeze addresses and wipe frozen balances: `freeze`, `unfreeze`, `freezeBatch`, `unfreezeBatch`, `wipeFrozenAddress`. Granted to `assetProtector` at init. |

---

## **SupplyControl** (supply contract)

Uses the same OpenZeppelin base plus three custom roles:

| Role | Purpose |
|------|--------|
| **DEFAULT_ADMIN_ROLE** | Admin. Used for authorizing upgrades (`_authorizeUpgrade`). |
| **SUPPLY_CONTROLLER_MANAGER_ROLE** | Manages supply controllers: add/remove supply controllers and update their config (rate limits, mint whitelist, etc.). Granted to `supplyControllerManager` at init. |
| **SUPPLY_CONTROLLER_ROLE** | Identifies addresses that are allowed to mint and burn. Granted per supply controller; only those addresses can trigger mint/burn. |
| **TOKEN_CONTRACT_ROLE** | Identifies the token contract that is allowed to call supply-control logic that affects rate limits (so only the linked token can trigger mint/burn from SupplyControl). Granted to the token address at init. |

---

## **Flow**

- **Token:** Admin configures supply control; pauser controls pause; asset protector handles freeze/wipe.
- **SupplyControl:** Admin can upgrade; supply controller manager adds/removes supply controllers and their config; each supply controller (address with `SUPPLY_CONTROLLER_ROLE`) can mint/burn; only the contract with `TOKEN_CONTRACT_ROLE` is allowed to use SupplyControl for those operations.
