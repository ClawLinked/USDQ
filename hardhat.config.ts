const dotenv = require('dotenv');
require("@nomicfoundation/hardhat-ethers");
require('@nomicfoundation/hardhat-toolbox');
require('@openzeppelin/hardhat-upgrades');
require("hardhat-contract-sizer");

dotenv.config();

const {
  PRIVATE_KEY,
  OPTIMISM_RPC_URL,
  OPTIMISM_SEPOLIA_RPC_URL,
  GAS_REPORTING,
  CHAINSCAN_API_KEY
} = process.env;

// Fallback URLs so compile works without .env
const optimismUrl = OPTIMISM_RPC_URL || "https://mainnet.optimism.io";
const optimismSepoliaUrl = OPTIMISM_SEPOLIA_RPC_URL || "https://sepolia.optimism.io";

module.exports = {
  defaultNetwork: "hardhat",
  networks: {
    optimism: {
      url: optimismUrl,
      ...(PRIVATE_KEY ? { accounts: [PRIVATE_KEY] } : {}),
    },
    optimismSepolia: {
      url: optimismSepoliaUrl,
      ...(PRIVATE_KEY ? { accounts: [PRIVATE_KEY] } : {}),
    },
  },
  gasReporter: {
    enabled: (GAS_REPORTING ? GAS_REPORTING == "true" : true),
  },
  solidity: {
    compilers: [
      {
        version: "0.8.17",
        settings: {
          optimizer: {
            enabled: true,
            runs: 200
          }
        }
      },
      {
        version: "0.4.24",
        settings: {
          optimizer: {
            enabled: true,
            runs: 200
          }
        }
      },
    ]
  },
  etherscan: {
    apiKey: CHAINSCAN_API_KEY || "",
  },
  paths: {
    sources: "./contracts",
    tests: "./test",
    cache: "./cache",
    artifacts: "./artifacts"
  },
};
