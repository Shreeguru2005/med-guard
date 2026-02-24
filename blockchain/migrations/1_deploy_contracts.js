const AccessControl = artifacts.require("AccessControl");
const AppointmentBooking = artifacts.require("AppointmentBooking");
const EmergencyOverride = artifacts.require("EmergencyOverride");

module.exports = function (deployer) {
    deployer.deploy(AccessControl);
    deployer.deploy(AppointmentBooking);
    deployer.deploy(EmergencyOverride);
};
