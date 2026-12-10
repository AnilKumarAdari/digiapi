const { Hospital } = require('../models');

/**
 * Create a hospital
 * @param {Object} hospitalBody
 * @returns {Promise<Hospital>}
 */
const createHospital = async (hospitalBody) => {
  if (await Hospital.isEmailTaken(hospitalBody.email)) {
    throw new ApiError(httpStatus.BAD_REQUEST, 'Email already taken');
  }
  return Hospital.create(hospitalBody);
};

/**
 * Query for hospitals
 * @param {Object} filter - Mongo filter
 * @param {Object} options - Query options
 * @param {string} [options.sortBy] - Sort option in the format: sortField:(desc|asc)
 * @param {number} [options.limit] - Maximum number of results per page (default = 10)
 * @param {number} [options.page] - Current page (default = 1)
 * @returns {Promise<QueryResult>}
 */
const queryHospitals = async (filter, options) => {
  const hospitals = await Hospital.paginate(filter, options);
  return hospitals;
};

/**
 * Get hospital by id
 * @param {ObjectId} id
 * @returns {Promise<Hospital>}
 */
const getHospitalById = async (id) => {
  return Hospital.findById(id);
};

/**
 * Get hospital by email
 * @param {string} email
 * @returns {Promise<Hospital>}
 */
const getHospitalByEmail = async (email) => {
  return Hospital.findOne({ email });
};

/**
 * Update hospital by id
 * @param {ObjectId} hospitalId
 * @param {Object} updateBody
 * @returns {Promise<Hospital>}
 */
const updateHospitalById = async (hospitalId, updateBody) => {
  const hospital = await getHospitalById(hospitalId);
  if (!hospital) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Hospital not found');
  }
  if (updateBody.email && (await Hospital.isEmailTaken(updateBody.email, hospitalId))) {
    throw new ApiError(httpStatus.BAD_REQUEST, 'Email already taken');
  }
  Object.assign(hospital, updateBody);
  await hospital.save();
  return hospital;
};

/**
 * Delete hospital by id
 * @param {ObjectId} hospitalId
 * @returns {Promise<Hospital>}
 */
const deleteHospitalById = async (hospitalId) => {
  const hospital = await getHospitalById(hospitalId);
  if (!hospital) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Hospital not found');
  }
  await hospital.remove();
  return hospital;
};

module.exports = {
  createHospital,
  queryHospitals,
  getHospitalById,
  getHospitalByEmail,
  updateHospitalById,
  deleteHospitalById,
};
