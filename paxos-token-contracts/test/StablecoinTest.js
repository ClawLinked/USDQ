const { deployStableCoinFixtureUSDQ } = require('./helpers/fixtures');
const { loadFixture } = require("@nomicfoundation/hardhat-network-helpers");
const { assert } = require('chai');

// Test stable coin specific features.
describe('Stable coin testing', function () {

  describe('USDQ testing', async function () {
    it('has correct name, symbol, and decimals', async function () {
      let { token } =  await loadFixture(deployStableCoinFixtureUSDQ);
      const name = await token.name();
      assert.equal(name, "CHEQs Token");
      const symbol = await token.symbol();
      assert.equal(symbol, "USDQ");
      const decimals = await token.decimals();
      assert.equal(decimals, 18);
    });
  });
});