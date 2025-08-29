const Registrar = artifacts.require("Registrar");

module.exports = function (deployer, network, accounts) {
  // Pass the first Ganache account (accounts[0]) as admin
  deployer.deploy(Registrar, accounts[0]);
};
