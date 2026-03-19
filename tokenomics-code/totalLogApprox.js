import { weiForAgent } from "./weiForAgent.js";
import { formatUnits } from "ethers";

function formatUSDQString(s) {
  const [intPart, decPart = ""] = s.split(".");
  return `${Number(intPart).toLocaleString("en-US")}.${decPart.slice(0, 6)}`;
}

let total = 0n;

// Exact sum: 1 to 100,000
for (let i = 1; i <= 100_000; i++) {
  total += weiForAgent(i);

  if (i % 1000 === 0) {
    process.stdout.write(
      `\r\x1b[K exact: i=${i.toLocaleString()} total USDQ=${formatUSDQString(formatUnits(total, 18))}`
    );
  }
}

console.log("\nFinished exact sum to 100,000");

// Approximate remainder with many log-spaced trapezoids
const start = 100_000;
const end = 1_000_000_000_000;
const stepsPerDecade = 100;

const log10Start = Math.log10(start);
const log10End = Math.log10(end);
const totalSteps = Math.ceil((log10End - log10Start) * stepsPerDecade);

let prev = start;

for (let k = 1; k <= totalSteps; k++) {
  let next = Math.round(10 ** (log10Start + k / stepsPerDecade));
  if (next <= prev) next = prev + 1;
  if (next > end) next = end;

  const aPrev = weiForAgent(prev + 1);
  const aNext = weiForAgent(next);

  const width = BigInt(next - prev);
  const segment = width * (aPrev + aNext) / 2n;

  total += segment;

  if (k % 50 === 0 || next === end) {
    process.stdout.write(
      `\r\x1b[K approx: n=${next.toLocaleString()} total USDQ=${formatUSDQString(formatUnits(total, 18))}`
    );
  }

  if (next === end) break;
  prev = next;
}

console.log("\nEstimated total USDQ:", formatUSDQString(formatUnits(total, 18)));
