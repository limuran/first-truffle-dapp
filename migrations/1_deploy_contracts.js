const InfoContracts = artifacts.require('InfoContract')
module.exports = function (deployer) {
  deployer.deploy(InfoContracts)
}
