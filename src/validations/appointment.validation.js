const Joi = require('joi');
const { objectId } = require('./custom.validation');

const createAppointment = {
  body: Joi.object().keys({
    userId: Joi.string().required(),
    appointmentDate: Joi.date().required(),
    treatment: Joi.string(),
    amountPaid: Joi.string(),
    discount: Joi.string(),
    hospitalName: Joi.string().required(),
    hospitalId: Joi.string().required(),
    appointmentFor: Joi.string().required(),
    status: Joi.string().required(),
  }),
};

const getAppointments = {
  query: Joi.object().keys({
    appointmentDate: Joi.date(),
    appointmentRegNumber: Joi.string(),
    sortBy: Joi.string(),
    limit: Joi.number().integer(),
    page: Joi.number().integer(),
  }),
};

const getAppointment = {
  params: Joi.object().keys({
    id: Joi.string().custom(objectId),
  }),
};

const updateAppointment = {
  params: Joi.object().keys({
    id: Joi.required().custom(objectId),
  }),
  body: Joi.object()
    .keys({
      userId: Joi.string().required(),
      appointmentDate: Joi.string().required(),
      treatment: Joi.string(),
      amountPaid: Joi.string(),
      discount: Joi.string(),
      hospitalName: Joi.string().required(),
      hospitalId: Joi.string().required(),
      appointmentFor: Joi.string().required(),
      status: Joi.string().required(),
    })
    .min(1),
};

const deleteAppointment = {
  params: Joi.object().keys({
    appointmentId: Joi.string().custom(objectId),
  }),
};

module.exports = {
  createAppointment,
  getAppointments,
  getAppointment,
  updateAppointment,
  deleteAppointment,
};
