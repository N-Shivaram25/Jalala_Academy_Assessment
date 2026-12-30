import Joi from 'joi'

const employeeShape = {
  employeeId: Joi.string().trim().min(1).max(40),
  firstName: Joi.string().trim().min(1).max(80),
  lastName: Joi.string().trim().min(1).max(80),
  email: Joi.string().trim().email().lowercase(),
  mobile: Joi.string().trim().pattern(/^\+?[0-9\s()-]{7,20}$/),
  gender: Joi.string().valid('Female', 'Male', 'Non-binary', 'Prefer not to say', ''),
  dateOfBirth: Joi.date().empty('').allow(null),
  department: Joi.string().trim().min(1).max(100),
  designation: Joi.string().trim().min(1).max(100),
  salary: Joi.number().min(0).allow(null),
  address: Joi.string().allow('').max(500),
  joiningDate: Joi.date(),
  status: Joi.string().valid('Active', 'Inactive').empty('').default('Active'),
}

const requiredEmployeeFields = ['employeeId', 'firstName', 'lastName', 'email', 'mobile', 'department', 'designation', 'joiningDate']
export const createEmployeeSchema = Joi.object(Object.fromEntries(Object.entries(employeeShape).map(([key, value]) => [key, requiredEmployeeFields.includes(key) ? value.required().messages({ 'any.required': `${key} is required.` }) : value])))
export const updateEmployeeSchema = Joi.object(employeeShape).min(1)