import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { addEmployee, updateEmployee } from '../features/employees/employeesSlice'

const DEPARTMENTS = ['IT', 'HR', 'Finance', 'Marketing', 'Sales', 'Support']

const emptyForm = {
  employeeId: '',
  name: '',
  email: '',
  department: 'IT',
  role: '',
  joinDate: '',
}

export default function EmployeeForm({ employee, onDone }) {
  const dispatch = useDispatch()
  const isEditMode = Boolean(employee)
  const [form, setForm] = useState(
    isEditMode
      ? {
          employeeId: employee.employeeId,
          name: employee.name,
          email: employee.email,
          department: employee.department,
          role: employee.role,
          joinDate: employee.joinDate,
        }
      : emptyForm
  )
  const [errors, setErrors] = useState({})

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }))
  }

  const validate = () => {
    const next = {}
    if (!form.employeeId.trim()) next.employeeId = 'Enter an employee ID.'
    if (!form.name.trim()) next.name = 'Enter a full name.'
    if (!form.email.trim()) next.email = 'Enter an email address.'
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) next.email = 'Enter a valid email address.'
    if (!form.role.trim()) next.role = 'Enter a job title.'
    if (!form.joinDate) next.joinDate = 'Pick a join date.'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validate()) return

    if (isEditMode) {
      dispatch(updateEmployee({ id: employee.id, changes: form }))
    } else {
      dispatch(addEmployee(form))
    }
    onDone()
  }

  return (
    <form className="employee-form" onSubmit={handleSubmit} noValidate>
      <div className="form-row">
        <label htmlFor="employeeId">Employee ID</label>
        <input
          id="employeeId"
          className="mono-input"
          placeholder="EMP-1008"
          value={form.employeeId}
          onChange={handleChange('employeeId')}
        />
        {errors.employeeId && <span className="field-error">{errors.employeeId}</span>}
      </div>

      <div className="form-row">
        <label htmlFor="name">Full name</label>
        <input
          id="name"
          placeholder="Jordan Blake"
          value={form.name}
          onChange={handleChange('name')}
        />
        {errors.name && <span className="field-error">{errors.name}</span>}
      </div>

      <div className="form-row">
        <label htmlFor="email">Email</label>
        <input
          id="email"
          className="mono-input"
          placeholder="jordan.blake@company.com"
          value={form.email}
          onChange={handleChange('email')}
        />
        {errors.email && <span className="field-error">{errors.email}</span>}
      </div>

      <div className="form-grid-2">
        <div className="form-row">
          <label htmlFor="department">Department</label>
          <select id="department" value={form.department} onChange={handleChange('department')}>
            {DEPARTMENTS.map((dept) => (
              <option key={dept} value={dept}>
                {dept}
              </option>
            ))}
          </select>
        </div>

        <div className="form-row">
          <label htmlFor="joinDate">Join date</label>
          <input
            id="joinDate"
            type="date"
            value={form.joinDate}
            onChange={handleChange('joinDate')}
          />
          {errors.joinDate && <span className="field-error">{errors.joinDate}</span>}
        </div>
      </div>

      <div className="form-row">
        <label htmlFor="role">Job title</label>
        <input
          id="role"
          placeholder="Product Designer"
          value={form.role}
          onChange={handleChange('role')}
        />
        {errors.role && <span className="field-error">{errors.role}</span>}
      </div>

      <div className="form-actions">
        <button type="button" className="btn-ghost" onClick={onDone}>
          Cancel
        </button>
        <button type="submit" className="btn-primary">
          {isEditMode ? 'Save changes' : 'Add to roster'}
        </button>
      </div>
    </form>
  )
}
