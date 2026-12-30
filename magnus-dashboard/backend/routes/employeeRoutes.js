import { Router } from 'express'
import { createEmployee, deleteEmployee, getEmployee, listEmployees, updateEmployee } from '../controllers/employeeController.js'
import { requireAuth } from '../middleware/authMiddleware.js'
import { validate } from '../middleware/validate.js'
import { createEmployeeSchema, updateEmployeeSchema } from '../validators/employeeValidation.js'

const router = Router()
router.use(requireAuth)
router.get('/', listEmployees)
router.post('/', validate(createEmployeeSchema), createEmployee)
router.get('/:id', getEmployee)
router.put('/:id', validate(updateEmployeeSchema), updateEmployee)
router.delete('/:id', deleteEmployee)

export default router