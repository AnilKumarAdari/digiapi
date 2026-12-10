/* eslint-disable no-unused-vars */
const httpStatus = require('http-status');
const pick = require('../utils/pick');
const ApiError = require('../utils/ApiError');
const catchAsync = require('../utils/catchAsync');
const { hospitalService } = require('../services');

const createHospital = catchAsync(async (req, res) => {
  const hospital = await hospitalService.createHospital(req.body);
  res.status(httpStatus.CREATED).send(hospital);
});

const getHospitals = catchAsync(async (req, res) => {
  const filter = pick(req.query, ['name', 'hospitalRegNumber']);
  const options = pick(req.query, ['sortBy', 'limit', 'page']);
  const result = await hospitalService.queryHospitals(filter, options);
  res.send(result);
});

const getHospital = catchAsync(async (req, res) => {
  const hospital = await hospitalService.getHospitalById(req.params.hospitalId);
  if (!hospital) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Hospital not found');
  }
  res.send(hospital);
});

const updateHospital = catchAsync(async (req, res) => {
  const hospital = await hospitalService.updateHospitalById(req.params.hospitalId, req.body);
  res.send(hospital);
});

const deleteHospital = catchAsync(async (req, res) => {
  await hospitalService.deleteHospitalById(req.params.hospitalId);
  res.status(httpStatus.NO_CONTENT).send();
});

module.exports = {
  createHospital,
  getHospitals,
  getHospital,
  updateHospital,
  deleteHospital,
};
