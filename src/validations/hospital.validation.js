const Joi = require('joi');
const { password, objectId } = require('./custom.validation');

const createHospital = {
  body: Joi.object().keys({
    email: Joi.string().required().email(),
    hospitalRegNumber: Joi.string().required(),
    name: Joi.string().required(),
    status: Joi.string().required().valid('pending', 'active', 'blocked'),
    address: Joi.string(),
    phone: Joi.string(),
  }),
};

const getHospitals = {
  query: Joi.object().keys({
    name: Joi.string(),
    hospitalRegNumber: Joi.string(),
    sortBy: Joi.string(),
    limit: Joi.number().integer(),
    page: Joi.number().integer(),
  }),
};

const getHospital = {
  params: Joi.object().keys({
    hospitalId: Joi.string().custom(objectId),
  }),
};

const updateHospital = {
  params: Joi.object().keys({
    hospitalId: Joi.required().custom(objectId),
  }),
  body: Joi.object()
    .keys({
      email: Joi.string().required().email(),
      hospitalRegNumber: Joi.string().required(),
      name: Joi.string().required(),
      status: Joi.string().required().valid('pending', 'active', 'blocked'),
      address: Joi.string(),
      phone: Joi.string(),
    })
    .min(1),
};

const deleteHospital = {
  params: Joi.object().keys({
    hospitalId: Joi.string().custom(objectId),
  }),
};

module.exports = {
  createHospital,
  getHospitals,
  getHospital,
  updateHospital,
  deleteHospital,
};
