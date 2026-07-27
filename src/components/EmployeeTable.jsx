import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {
  selectFilteredEmployees,
  selectAllEmployees,
  deleteEmployee,
} from '../features/employees/employeesSlice'
import Modal from './Modal'
import EmployeeForm from './EmployeeForm'

function initials(name) {
  return name
    .split(' ')
    .map((part) => part[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()
}

function formatDate(dateStr) {
  if (!dateStr) return '—'
  const d = new Date(dateStr)
  if (Number.isNaN(d.getTime())) return dateStr
  return d.toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })
}

export default function EmployeeTable() {
  const dispatch = useDispatch()
  const employees = useSelector(selectFilteredEmployees)
  const totalCount = useSelector(selectAllEmployees).length

  const [viewing, setViewing] = useState(null)
  const [editing, setEditing] = useState(null)
  const [pendingDelete, setPendingDelete] = useState(null)

  const confirmDelete = () => {
    dispatch(deleteEmployee(pendingDelete.id))
    setPendingDelete(null)
  }

  if (employees.length === 0) {
    return (
      <div className="empty-state">
        <p className="empty-title">No records match.</p>
        <p className="empty-sub">
          {totalCount === 0
            ? 'The roster is empty. Add an employee to get started.'
            : 'Adjust the search term or department filter to see results.'}
        </p>
      </div>
    )
  }

  return (
    <>
      <div className="roster-list">
        {employees.map((emp) => (
          <div key={emp.id} className={`roster-card dept-${emp.department.toLowerCase()}`}>
            <div className="dept-tab" aria-hidden="true">
              {emp.department}
            </div>
            <div className="roster-main">
              <div className="avatar">{initials(emp.name)}</div>
              <div className="roster-info">
                <div className="roster-name-row">
                  <span className="roster-name">{emp.name}</span>
                  <span className="roster-id">{emp.employeeId}</span>
                </div>
                <div className="roster-meta">
                  <span>{emp.role}</span>
                  <span className="dot">·</span>
                  <span className="roster-email">{emp.email}</span>
                </div>
              </div>
            </div>
            <div className="roster-actions">
              <button className="btn-ghost small" onClick={() => setViewing(emp)}>
                View
              </button>
              <button className="btn-ghost small" onClick={() => setEditing(emp)}>
                Edit
              </button>
              <button className="btn-danger small" onClick={() => setPendingDelete(emp)}>
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {viewing && (
        <Modal title="Employee record" onClose={() => setViewing(null)}>
          <dl className="detail-grid">
            <dt>Employee ID</dt>
            <dd className="mono">{viewing.employeeId}</dd>
            <dt>Full name</dt>
            <dd>{viewing.name}</dd>
            <dt>Email</dt>
            <dd className="mono">{viewing.email}</dd>
            <dt>Department</dt>
            <dd>
              <span className={`dept-pill dept-${viewing.department.toLowerCase()}`}>
                {viewing.department}
              </span>
            </dd>
            <dt>Job title</dt>
            <dd>{viewing.role}</dd>
            <dt>Join date</dt>
            <dd>{formatDate(viewing.joinDate)}</dd>
          </dl>
          <div className="form-actions">
            <button className="btn-primary" onClick={() => setViewing(null)}>
              Close
            </button>
          </div>
        </Modal>
      )}

      {editing && (
        <Modal title={`Edit ${editing.name}`} onClose={() => setEditing(null)}>
          <EmployeeForm employee={editing} onDone={() => setEditing(null)} />
        </Modal>
      )}

      {pendingDelete && (
        <Modal title="Remove employee?" onClose={() => setPendingDelete(null)}>
          <p className="confirm-text">
            This will permanently remove <strong>{pendingDelete.name}</strong> (
            {pendingDelete.employeeId}) from the roster.
          </p>
          <div className="form-actions">
            <button className="btn-ghost" onClick={() => setPendingDelete(null)}>
              Cancel
            </button>
            <button className="btn-danger" onClick={confirmDelete}>
              Delete employee
            </button>
          </div>
        </Modal>
      )}
    </>
  )
}
