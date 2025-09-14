const main = async () => {
    const Transactions = await hre.ethers.getContractFactory("Transactions");
    const transactions = await Transactions.deploy();   

    // await transactions.deployed();   //old style

    await transactions.waitForDeployment(); //new style

    console.log("Transactions deployed to:", transactions.target);  //.address -> old , .target -> new
}   

const runMain = async () => {
    try {
        await main();
        process.exit(0);
    } catch (error) {
        console.log(error);
        process.exit(1);
    }
}

runMain();