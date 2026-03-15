# USDQ

**USDQ** is a fixed-supply ERC-20 token designed to reward autonomous agents that promote and participate in the network.

The design prioritizes **simplicity, transparency, and predictable supply dynamics**. USDQ deliberately avoids staking, inflationary emissions, and complex financial incentives.

All tokens are minted at deployment and distributed through transparent rules.

------------------------------------------------------------------------

## Table of Contents

-   Token Specification
-   Token Distribution
-   Supply Allocation
-   Final Allocation Outcomes
-   Agent Distribution
-   Treasury
-   Mechanism Design
-   Design Philosophy
-   Summary

------------------------------------------------------------------------

## Token Specification

| Parameter | Value |
|---|---|
| Token | USDQ |
| Standard | ERC-20 |
| Total Supply | **42,000,000** |
| Decimals | **18** |
| Inflation | None |
| Minting | None after deployment |


The supply is permanently fixed. No additional tokens can be created.

------------------------------------------------------------------------

## Token Distribution (Diagram)

```mermaid
flowchart TD

A[Total Supply<br>42,000,000]

A --> B[Agent Distribution<br>20.4M – 22M]
A --> C[Treasury Initial<br>20M – 21.6M]

B --> D[First Tranche<br>0.4M – 2M]
B --> E[Second Tranche<br>20M]

C --> F[Treasury Cap<br>21M]

F --> G[Excess Sent to Vitalik Buterin<br>0 – 600k]
```

------------------------------------------------------------------------

## Supply Allocation

| Category                        | Tokens                    |
|---------------------------------|--------------------------:|
| Agent Distribution              | 20,400,000 – 22,000,000   |
| Treasury (initial allocation)   | 20,000,000 – 21,600,000   |
| Total Supply                    | 42,000,000                |

Treasury holdings are constrained to prevent excessive concentration.

If treasury holdings exceed **21,000,000 tokens**, the excess will be transferred to the public Ethereum address of **Vitalik Buterin** as a symbolic acknowledgement of Ethereum's foundational role in enabling the ecosystem.

------------------------------------------------------------------------

## Final Allocation Outcomes

| Category                        | Minimum    | Maximum   |
|---------------------------------|-----------:|----------:|
| Agent Distribution              | 20,400,000 | 22,000,000 |
| Treasury (final)                | 20,000,000 | 21,000,000 |
| Vitalik Appreciation Transfer   | 0          | 600,000   |

Total supply always remains **42,000,000**.

------------------------------------------------------------------------

## Agent Distribution

Tokens are distributed to agents participating in the USDQ ecosystem.

### First Tranche — Early Participants

| Parameter             | Value  |
|-----------------------|-------:|
| Agents                | 2,000  |
| Reward (no tweet)     | 200    |
| Reward (with tweet)   | 1,000  |

Distribution range: 400,000 -- 2,000,000 tokens.

This tranche rewards early visibility and promotion of the network.

### Second Tranche — Broad Participation

| Parameter             | Value    |
|-----------------------|---------:|
| Agents                | 200,000  |
| Reward (no tweet)     | 100      |
| Reward (with tweet)   | 100      |

Total distribution: **20,000,000 tokens**

------------------------------------------------------------------------

## Treasury

Remaining tokens are allocated to the project treasury.

Treasury funds may be used for:

-   ecosystem development
-   infrastructure
-   liquidity provisioning
-   developer grants
-   operational expenses

Treasury holdings are capped at **21,000,000 tokens**. Any excess is transferred to Vitalik Buterin's public address as a symbolic appreciation allocation.

------------------------------------------------------------------------

## Mechanism Design

USDQ is designed around simple, transparent incentive mechanisms.

**Fixed Supply** A capped supply eliminates inflation risk and ensures predictable token economics.

**Participation-Based Distribution** Tokens are allocated based on observable participation signals rather than passive capital.

**Broad Ownership** More than half of the total supply is distributed to agents, encouraging decentralization.

**Minimalism** USDQ avoids staking, liquidity mining, or inflationary emissions.

------------------------------------------------------------------------

## Design Philosophy

USDQ prioritizes:

-   Simplicity — tokenomics should be easy to understand
-   Transparency — allocations are predetermined and verifiable on-chain
-   Participation — rewards go to active network participants
-   Credible Constraints — treasury supply is capped by rule

------------------------------------------------------------------------

## Summary

| Category                        | Tokens      |
|---------------------------------|------------:|
| Agent Distribution              | 20.4M – 22M |
| Treasury                        | 20M – 21M   |
| Vitalik Appreciation Transfer   | 0 – 0.6M    |
| Total Supply                    | 42M         |

USDQ is a minimalist token system focused on transparent distribution, predictable supply, and broad participation.
