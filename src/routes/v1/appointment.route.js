const express = require('express');
const auth = require('../../middlewares/auth');
const validate = require('../../middlewares/validate');
const appointmentValidation = require('../../validations/appointment.validation');
const appointmentController = require('../../controllers/appointment.controller');

const router = express.Router();

router
  .route('/')
  .post(
    auth('manageAppointment'),
    validate(appointmentValidation.createAppointment),
    appointmentController.createAppointment
  )
  .get(auth('getAppointments'), validate(appointmentValidation.getAppointment), appointmentController.getAppointment);

router
  .route('/:appointmentId')
  .get(auth('getAppointment'), validate(appointmentValidation.getAppointment), appointmentController.getAppointment)
  .patch(
    auth('manageAppointment'),
    validate(appointmentValidation.updateAppointment),
    appointmentController.updateAppointment
  )
  .delete(
    auth('manageAppointment'),
    validate(appointmentValidation.deleteAppointment),
    appointmentController.deleteAppointment
  );

module.exports = router;
