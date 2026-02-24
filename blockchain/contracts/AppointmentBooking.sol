// SPDX-License-Identifier: MIT
pragma solidity ^0.8.17;

contract AppointmentBooking {

    struct Appointment {
        address patient;
        address doctor;
        uint256 timeSlot;
        bool approved;
    }

    Appointment[] public appointments;

    event AppointmentRequested(
        uint256 appointmentId,
        address patient,
        address doctor,
        uint256 timeSlot
    );

    event AppointmentApproved(
        uint256 appointmentId,
        address doctor
    );

    function requestAppointment(address _doctor, uint256 _timeSlot) public {
        appointments.push(
            Appointment(msg.sender, _doctor, _timeSlot, false)
        );

        emit AppointmentRequested(
            appointments.length - 1,
            msg.sender,
            _doctor,
            _timeSlot
        );
    }

    function approveAppointment(uint256 _id) public {
        require(
            appointments[_id].doctor == msg.sender,
            "Not authorized"
        );

        appointments[_id].approved = true;

        emit AppointmentApproved(_id, msg.sender);
    }
}
