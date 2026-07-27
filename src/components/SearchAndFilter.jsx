import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {
  selectSearchTerm,
  selectSearchField,
  selectDepartmentFilter,
  setSearchTerm,
  setSearchField,
  setDepartmentFilter,
} from '../features/employees/employeesSlice'

const DEPARTMENTS = ['All', 'IT', 'HR', 'Finance', 'Marketing', 'Sales', 'Support']

const FIELD_LABELS = {
  name: 'Name',
  email: 'Email',
  employeeId: 'Employee ID',
}

export default function SearchAndFilter() {
  const dispatch = useDispatch()
  const searchTerm = useSelector(selectSearchTerm)
  const searchField = useSelector(selectSearchField)
  const departmentFilter = useSelector(selectDepartmentFilter)

  return (
    <div className="toolbar">
      <div className="search-group">
        <input
          className="search-input"
          type="search"
          placeholder={`Search by ${FIELD_LABELS[searchField].toLowerCase()}...`}
          value={searchTerm}
          onChange={(e) => dispatch(setSearchTerm(e.target.value))}
          aria-label="Search employees"
        />
        <div className="search-field-toggle" role="group" aria-label="Search field">
          {Object.entries(FIELD_LABELS).map(([field, label]) => (
            <button
              key={field}
              type="button"
              className={`toggle-chip ${searchField === field ? 'active' : ''}`}
              onClick={() => dispatch(setSearchField(field))}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="dept-filter" role="group" aria-label="Filter by department">
        {DEPARTMENTS.map((dept) => (
          <button
            key={dept}
            type="button"
            className={`dept-chip ${departmentFilter === dept ? 'active' : ''}`}
            data-dept={dept}
            onClick={() => dispatch(setDepartmentFilter(dept))}
          >
            {dept}
          </button>
        ))}
      </div>
    </div>
  )
}
