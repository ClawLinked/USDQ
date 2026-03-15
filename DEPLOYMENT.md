# USDQ token deployment arguments

USDQ extends **PaxosTokenV2** and is deployed behind a proxy. Full deployment involves **two contracts**: the **USDQ token** (implementation + proxy) and **SupplyControl**. After deploying SupplyControl, the token’s supply control must be set via `setSupplyControl(supplyControlAddress)` (by the token admin).

---

## 1. USDQ token (proxy)

Deployed via implementation + **AdminUpgradeabilityProxy**. After deployment, `changeAdmin(TOKEN_ADMIN_ADDRESS)` is called, then `initialize(...)` on the proxy.

### `initialize(uint48 initialDelay, address initialOwner, address pauser, address assetProtector)`

| Argument | Type | Description |
|----------|------|-------------|
| **initialDelay** | `uint48` | Delay (e.g. seconds) before a new default admin can accept a transfer. Script uses `10`. |
| **initialOwner** | `address` | Becomes holder of `DEFAULT_ADMIN_ROLE` and returned by `owner()`. |
| **pauser** | `address` | Receives `PAUSE_ROLE` (can call `pause` / `unpause`). |
| **assetProtector** | `address` | Receives `ASSET_PROTECTION_ROLE` (freeze / unfreeze / wipe). |

### Environment variables (from `scripts/deploy.js`)

| Variable | Maps to |
|----------|---------|
| `TOKEN_CONTRACT_NAME` | Contract to deploy (e.g. `"USDQ"`). |
| `TOKEN_ADMIN_ADDRESS` | Proxy admin (receives admin via `changeAdmin`). |
| `TOKEN_OWNER_ADDRESS` | `initialOwner`. |
| `PAUSER_ADDRESS` | `pauser`. |
| `ASSET_PROTECTOR_ADDRESS` | `assetProtector`. |

---

## 2. SupplyControl (proxy)

Deployed via OpenZeppelin upgrades (proxy). After deployment, the **token** must be configured with the SupplyControl address: token admin calls `token.setSupplyControl(supplyControlAddress)`.

### `initialize(initialOwner, supplyControllerManager, tokenAddress, scInitializationConfig)`

| Argument | Type | Description |
|----------|------|-------------|
| **initialOwner** | `address` | Default admin for SupplyControl (e.g. same as token owner). |
| **supplyControllerManager** | `address` | Receives `SUPPLY_CONTROLLER_MANAGER_ROLE` (add/remove supply controllers, update config). |
| **tokenAddress** | `address` | USDQ proxy address. Receives `TOKEN_CONTRACT_ROLE`. |
| **scInitializationConfig** | `SupplyControllerInitialization[]` | List of supply controllers to add at init. |

### `SupplyControllerInitialization` (per entry)

| Field | Type | Description |
|-------|------|-------------|
| **newSupplyController** | `address` | Address that can mint/burn (gets `SUPPLY_CONTROLLER_ROLE`). |
| **limitConfig** | `(uint256 limitCapacity, uint256 refillPerSecond)` | Rate limit: max amount per period and refill per second. Use `0, 0` to effectively skip limit. |
| **mintAddressWhitelist** | `address[]` | Addresses this supply controller is allowed to mint to (can be empty `[]`). |
| **allowAnyMintAndBurnAddress** | `bool` | If `true`, this supply controller can mint to and burn from any address. |

Example (from `deploySupplyController.js`): two supply controllers — **cold** (no rate limit) and **warm** (with rate limit):

- Cold: `[COLD_SUPPLY_CONTROLLER_ADDRESS, [0, 0], COLD_MINT_ADDRESS_LIST.split(','), false]`
- Warm: `[WARM_SUPPLY_CONTROLLER_ADDRESS, [WARM_LIMIT_CAPACITY, WARM_REFILL_PER_SECOND], WARM_MINT_ADDRESS_LIST.split(','), false]`

### Environment variables (from `scripts/deploySupplyController.js`)

| Variable | Maps to |
|----------|---------|
| `SUPPLY_CONTROL_ADMIN_ADDRESS` | `initialOwner` for SupplyControl. |
| `SUPPLY_CONTROL_MANAGER_ADDRESS` | `supplyControllerManager`. |
| `TOKEN_PROXY_ADDRESS` | `tokenAddress` (USDQ proxy). |
| `COLD_SUPPLY_CONTROLLER_ADDRESS` | Cold supply controller address. |
| `COLD_MINT_ADDRESS_LIST` | Comma-separated addresses for cold mint whitelist. |
| `WARM_SUPPLY_CONTROLLER_ADDRESS` | Warm supply controller address. |
| `WARM_LIMIT_CAPACITY` | Rate limit capacity for warm controller. |
| `WARM_REFILL_PER_SECOND` | Refill per second for warm controller. |
| `WARM_MINT_ADDRESS_LIST` | Comma-separated addresses for warm mint whitelist. |

---

## Deployment order

1. Deploy USDQ implementation and proxy; call `changeAdmin(TOKEN_ADMIN_ADDRESS)` and `initialize(initialDelay, initialOwner, pauser, assetProtector)` on the proxy.
2. Deploy SupplyControl proxy and call `initialize(initialOwner, supplyControllerManager, tokenProxyAddress, scInitializationConfig)`.
3. Token admin calls `token.setSupplyControl(supplyControlProxyAddress)` so the token uses the new SupplyControl.
