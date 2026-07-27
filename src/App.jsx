import React, { useState } from 'react'
import { useSelector } from 'react-redux'
import {
  selectFilteredEmployees,
  selectAllEmployees,
} from './features/employees/employeesSlice'
import SearchAndFilter from './components/SearchAndFilter'
import EmployeeTable from './components/EmployeeTable'
import EmployeeForm from './components/EmployeeForm'
import Modal from './components/Modal'

export default function App() {
  const [isAddOpen, setAddOpen] = useState(false)
  const visibleCount = useSelector(selectFilteredEmployees).length
  const totalCount = useSelector(selectAllEmployees).length

  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="brand">
          <span className="brand-mark">▣</span>
          <div>
            <h1>Roster</h1>
            <p className="brand-sub">Employee directory · Redux Toolkit</p>
          </div>
        </div>
        <button className="btn-primary" onClick={() => setAddOpen(true)}>
          + Add employee
        </button>
      </header>

      <main className="app-main">
        <SearchAndFilter />

        <div className="result-count">
          Showing <strong>{visibleCount}</strong> of <strong>{totalCount}</strong> employees
        </div>

        <EmployeeTable />
      </main>

      {isAddOpen && (
        <Modal title="Add employee" onClose={() => setAddOpen(false)}>
          <EmployeeForm onDone={() => setAddOpen(false)} />
        </Modal>
      )}
    </div>
  )
}
