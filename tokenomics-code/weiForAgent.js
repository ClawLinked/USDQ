import Decimal from "decimal.js";

Decimal.set({
  precision: 80,
  rounding: Decimal.ROUND_FLOOR,
});

const EXPONENT = new Decimal("0.7093013076574459");
const NUMERATOR_WEI = new Decimal("1000").mul(new Decimal("1e18")); // 1000 USDQ in wei
const PIVOT = new Decimal("99999");

/**
 * Returns the allocation for agent n in wei.
 *
 * Constraints built into the curve:
 * - agent 1 gets 1000 USDQ
 * - agent 100000 gets 100 USDQ
 *
 * @param {number | string | bigint} n - 1-indexed agent number
 * @returns {bigint} allocation in wei
 */
export function weiForAgent(n) {
  const nDec = new Decimal(n.toString());

  if (!nDec.isInteger() || nDec.lt(1)) {
    throw new Error("n must be a positive integer");
  }

  // Return 1000 USDQ for agent 1
  if (nDec.eq(1)) {
    return 1000n * 10n ** 18n;
  }

  // Return 0 for anything beyond 100 billion
  if (nDec.gt("100000000000")) {
    return 0n;
  }

  const ratio = nDec.minus(1).div(PIVOT);
  const denominator = new Decimal(1).plus(
    new Decimal(9).mul(ratio.pow(EXPONENT))
  );

  const wei = NUMERATOR_WEI.div(denominator).floor();
  return BigInt(wei.toFixed(0));
}
