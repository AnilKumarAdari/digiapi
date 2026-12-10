const mongoose = require('mongoose');
const { toJSON, paginate } = require('./plugins');
const { appointmentsFor, appointmentsStatus } = require('../config/roles');

const appointmentSchema = mongoose.Schema(
  {
    userId: {
      type: String,
      required: true,
    },
    appointmentDate: {
      type: Date,
      required: true,
    },
    treatment: {
      type: String,
      required: true,
    },
    amountPaid: {
      type: Number,
    },
    discount: {
      type: Number,
    },
    hospitalName: {
      type: String,
      required: true,
    },
    hospitalId: {
      type: String,
      required: true,
    },
    appointmentFor: {
      type: String,
      enum: appointmentsFor,
      default: 'self',
    },
    status: {
      type: String,
      enum: appointmentsStatus,
      default: 'pending',
    },
  },
  {
    timestamps: true,
  }
);

// add plugin that converts mongoose to json
appointmentSchema.plugin(toJSON);
appointmentSchema.plugin(paginate);

/**
 * @typedef Appointment
 */
const Appointment = mongoose.model('Appointment', appointmentSchema);

module.exports = Appointment;
