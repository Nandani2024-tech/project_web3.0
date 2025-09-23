// const main = async () => {
//     const Transactions = await hre.ethers.getContractFactory("Transactions");
//     const transactions = await Transactions.deploy();   

//     // await transactions.deployed();   //old style

//     await transactions.waitForDeployment(); //new style

//     console.log("Transactions deployed to:", transactions.target);  //.address -> old , .target -> new
// }   

// const runMain = async () => {
//     try {
//         await main();
//         process.exit(0);
//     } catch (error) {
//         console.log(error);
//         process.exit(1);
//     }
// }

// runMain();

const hre = require("hardhat");

async function main() {
  // Get the contract factory for Transactions
  const Transactions = await hre.ethers.getContractFactory("Transactions");

  // Deploy the contract
  const transactions = await Transactions.deploy();

  // Wait for deployment to finish
  await transactions.waitForDeployment();

  // Log the deployed contract address
  console.log("Transactions deployed to:", transactions.target);

  // Optional: Verify the contract works by calling a function
  const txCount = await transactions.getTransactionCount();
  console.log("Initial Transaction Count:", txCount);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});

