import { weiForAgent } from "./weiForAgent.js";
import { formatUnits } from "ethers";

const n = process.argv[2];

if (!n) {
  console.log("Usage: node run.js <agent_number>");
  process.exit(1);
}

const wei = weiForAgent(n);

console.log("Wei:", wei.toString());
console.log("Tokens:", formatUnits(wei, 18));
