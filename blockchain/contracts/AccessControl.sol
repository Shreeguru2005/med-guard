// SPDX-License-Identifier: MIT
pragma solidity ^0.8.17;

contract AccessControl {

    struct AccessPermission {
        address doctor;
        bool granted;
    }

    mapping(address => AccessPermission[]) public permissions;

    event AccessGranted(address patient, address doctor);
    event AccessRevoked(address patient, address doctor);

    function grantAccess(address _doctor) public {
        permissions[msg.sender].push(AccessPermission(_doctor, true));
        emit AccessGranted(msg.sender, _doctor);
    }

    function revokeAccess(address _doctor) public {
        for (uint i = 0; i < permissions[msg.sender].length; i++) {
            if (permissions[msg.sender][i].doctor == _doctor) {
                permissions[msg.sender][i].granted = false;
                emit AccessRevoked(msg.sender, _doctor);
            }
        }
    }

    function checkAccess(address _patient, address _doctor) public view returns (bool) {
        for (uint i = 0; i < permissions[_patient].length; i++) {
            if (
                permissions[_patient][i].doctor == _doctor &&
                permissions[_patient][i].granted == true
            ) {
                return true;
            }
        }
        return false;
    }
}
