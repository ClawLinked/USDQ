import { expect } from "chai";
import { network } from "hardhat";

const { ethers } = await network.connect();

describe("Counter", function () {
  it("starts at zero", async function () {
    const counter = await ethers.deployContract("Counter");

    expect(await counter.x()).to.equal(0n);
  });

  it("increments by 1 with inc()", async function () {
    const counter = await ethers.deployContract("Counter");

    await expect(counter.inc()).to.emit(counter, "Increment").withArgs(1n);
    expect(await counter.x()).to.equal(1n);
  });

  it("increments by N with incBy()", async function () {
    const counter = await ethers.deployContract("Counter");

    await expect(counter.incBy(7)).to.emit(counter, "Increment").withArgs(7n);
    expect(await counter.x()).to.equal(7n);
  });

  it("reverts incBy(0)", async function () {
    const counter = await ethers.deployContract("Counter");

    await expect(counter.incBy(0)).to.be.revertedWith(
      "incBy: increment should be positive",
    );
  });

  it("matches state with sum of Increment events", async function () {
    const counter = await ethers.deployContract("Counter");
    const deploymentBlockNumber = await ethers.provider.getBlockNumber();

    for (let i = 1; i <= 10; i++) {
      await counter.incBy(i);
    }

    const events = await counter.queryFilter(
      counter.filters.Increment(),
      deploymentBlockNumber,
      "latest",
    );

    let total = 0n;
    for (const event of events) {
      total += event.args.by;
    }

    expect(await counter.x()).to.equal(total);
  });
});
