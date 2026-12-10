const express = require('express');
const auth = require('../../middlewares/auth');
const validate = require('../../middlewares/validate');
const hospitalValidation = require('../../validations/hospital.validation');
const hospitalController = require('../../controllers/hospital.controller');

const router = express.Router();

router
  .route('/')
  .post(auth('manageHospitals'), validate(hospitalValidation.createHospital), hospitalController.createHospital)
  .get(auth('getHospitals'), validate(hospitalValidation.getHospitals), hospitalController.getHospitals);

router
  .route('/:hospitalId')
  .get(auth('getHospitals'), validate(hospitalValidation.getHospital), hospitalController.getHospital)
  .patch(auth('manageHospitals'), validate(hospitalValidation.updateHospital), hospitalController.updateHospital)
  .delete(auth('manageHospitals'), validate(hospitalValidation.deleteHospital), hospitalController.deleteHospital);

module.exports = router;
