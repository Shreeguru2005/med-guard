const { Web3 } = require("web3");
require("dotenv").config();

const web3 = new Web3("http://127.0.0.1:7545");

const contract = require("../../blockchain/build/contracts/AppointmentBooking.json");

const contractAddress = "0x9B7d70245F20F89c69331a60F2426bBe43294BC4";

const appointmentContract = new web3.eth.Contract(
    contract.abi,
    contractAddress
);

module.exports = { web3, appointmentContract };
