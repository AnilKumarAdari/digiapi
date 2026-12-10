const { object } = require('joi');

const allRoles = {
  user: ['getUsers', 'manageUsers'],
  manager: ['getUsers', 'manageUsers'],
  admin: ['getUsers', 'manageUsers', 'getHospitals', 'manageHospitals', 'manageAppointment','getAppointments'],
};

const accountStatus = {
  pending: 'pending',
  active: 'active',
  blocked: 'blocked',
};

const appointmentStatus = {
  pending: 'pending',
  scheduled: 'scheduled',
  canceled: 'canceled',
};

const appointmentFor = {
  self: 'self',
  family: 'family',
  others: 'others',
};

const roles = Object.keys(allRoles);
const roleRights = new Map(Object.entries(allRoles));
const accStatus = Object.keys(accountStatus);
const appointmentsFor = Object.keys(appointmentFor);
const appointmentsStatus = Object.keys(appointmentStatus);

module.exports = {
  roles,
  roleRights,
  accStatus,
  appointmentsFor,
  appointmentsStatus,
};
