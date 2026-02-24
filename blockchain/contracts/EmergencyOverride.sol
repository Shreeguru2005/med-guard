// SPDX-License-Identifier: MIT
pragma solidity ^0.8.17;

contract EmergencyOverride {

    address public admin;

    event EmergencyAccess(address patient, address doctor);

    constructor() {
        admin = msg.sender;
    }

    function grantEmergencyAccess(
        address _patient,
        address _doctor
    ) public {
        require(msg.sender == admin, "Only admin");

        emit EmergencyAccess(_patient, _doctor);
    }
}
