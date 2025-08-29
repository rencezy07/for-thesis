const HDWalletProvider = require("@truffle/hdwallet-provider");

const privateKey = "8f2a55949038a9610f50fb23b5883af3b4ecb3c3bb792cbcefbd1542c692be63"; // 👈 replace with validator account/private key
const besuRpcUrl = "http://127.0.0.1:8545"; // 👈 RPC endpoint of your Besu node

module.exports = {
  networks: {
    development: {
      host: "127.0.0.1",     
      port: 7545,            
      network_id: "*",       
    },
    besu: {
      provider: () => new HDWalletProvider(privateKey, besuRpcUrl),
      network_id: "1337", // must match chainId in your genesis.json
      gas: 4500000,
      gasPrice: 0, // IBFT2 is PoA → gasPrice often set to 0
    },
  },
  compilers: {
    solc: {
      evmVersion: "istanbul",
      version: "0.8.20",
    },
  },
};
