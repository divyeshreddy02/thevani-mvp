async function main() {
  const [deployer] = await ethers.getSigners();
  console.log("Deploying with", deployer.address);

  // example if you have a contract named MyContract.sol
  // const Factory = await ethers.getContractFactory("MyContract");
  // const instance = await Factory.deploy();
  // await instance.deployed();
  // console.log("MyContract deployed to:", instance.address);

  console.log("No contracts were deployed in this template. Replace with your deploy logic.");
}
main().catch((e) => { console.error(e); process.exit(1); });
