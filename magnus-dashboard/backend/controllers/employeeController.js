import Employee from '../models/Employee.js'

export async function listEmployees(req, res) {
  const employees = await Employee.find().sort({ createdAt: -1 }).lean()
  res.json({ data: employees })
}

export async function getEmployee(req, res) {
  const employee = await Employee.findById(req.params.id).lean()
  if (!employee) return res.status(404).json({ message: 'Employee not found.' })
  res.json({ data: employee })
}

export async function createEmployee(req, res) {
  const employee = await Employee.create(req.body)
  res.status(201).json({ data: employee })
}

export async function updateEmployee(req, res) {
  const employee = await Employee.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true })
  if (!employee) return res.status(404).json({ message: 'Employee not found.' })
  res.json({ data: employee })
}

export async function deleteEmployee(req, res) {
  const employee = await Employee.findByIdAndDelete(req.params.id)
  if (!employee) return res.status(404).json({ message: 'Employee not found.' })
  res.json({ data: { id: employee.id, message: 'Employee deleted.' } })
}