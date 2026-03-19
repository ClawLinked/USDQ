import { weiForAgent } from "./weiForAgent.js";
import { formatUnits } from "ethers";

function formatUSDQ(wei) {
  const s = formatUnits(wei, 18); // string like "1234567.891234..."
  const [intPart, decPart] = s.split(".");

  const formattedInt = Number(intPart).toLocaleString("en-US");

  return decPart ? `${formattedInt}.${decPart}` : formattedInt;
}

let total = 0n;

for (let i = 1; i <= 100000000000; i++) {
  total += weiForAgent(i);

  if (i % 1000 === 0) {
    process.stdout.write(
      `\r\x1b[K i=${i.toLocaleString()} total USDQ=${formatUSDQ(total)}`
    );
  }
}

console.log("\nFinal total USDQ:", formatUSDQ(total));
