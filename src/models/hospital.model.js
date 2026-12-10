const mongoose = require('mongoose');
const { toJSON, paginate } = require('./plugins');
const { accStatus } = require('../config/roles');

const hospitalSchema = mongoose.Schema(
  {
    hospitalRegNumber: {
      type: String,
      required: true,
      trim: true,
    },
    name: {
      type: String,
      required: true,
    },
    address: {
      type: String,
      required: true,
    },
    phone: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
    },
    status: {
      type: String,
      enum: accStatus,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

// add plugin that converts mongoose to json
hospitalSchema.plugin(toJSON);
hospitalSchema.plugin(paginate);

/**
 * Check if email is taken
 * @param {string} email - The hospital's email
 * @param {ObjectId} [excludeUserId] - The id of the hospital to be excluded
 * @returns {Promise<boolean>}
 */
hospitalSchema.statics.isEmailTaken = async function (email, excludeUserId) {
  const hospital = await this.findOne({ email, _id: { $ne: excludeUserId } });
  return !!hospital;
};

/**
 * @typedef Hospital
 */
const Hospital = mongoose.model('Hospital', hospitalSchema);

module.exports = Hospital;
