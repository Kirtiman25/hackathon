import { createSlice, createSelector, nanoid } from '@reduxjs/toolkit'

const seedEmployees = [
  { id: nanoid(6), employeeId: 'EMP-1001', name: 'Ava Thompson', email: 'ava.thompson@company.com', department: 'IT', role: 'Software Engineer', joinDate: '2022-03-14' },
  { id: nanoid(6), employeeId: 'EMP-1002', name: 'Marcus Reid', email: 'marcus.reid@company.com', department: 'HR', role: 'HR Specialist', joinDate: '2021-07-01' },
  { id: nanoid(6), employeeId: 'EMP-1003', name: 'Priya Nandakumar', email: 'priya.n@company.com', department: 'Finance', role: 'Financial Analyst', joinDate: '2023-01-09' },
  { id: nanoid(6), employeeId: 'EMP-1004', name: 'Diego Alvarez', email: 'diego.alvarez@company.com', department: 'Marketing', role: 'Brand Manager', joinDate: '2020-11-23' },
  { id: nanoid(6), employeeId: 'EMP-1005', name: 'Lena Fischer', email: 'lena.fischer@company.com', department: 'Sales', role: 'Account Executive', joinDate: '2022-09-05' },
  { id: nanoid(6), employeeId: 'EMP-1006', name: 'Tomasz Kowalski', email: 'tomasz.k@company.com', department: 'Support', role: 'Support Lead', joinDate: '2023-06-18' },
  { id: nanoid(6), employeeId: 'EMP-1007', name: 'Grace Okafor', email: 'grace.okafor@company.com', department: 'IT', role: 'DevOps Engineer', joinDate: '2021-02-28' },
]

const initialState = {
  list: seedEmployees,
  searchTerm: '',
  searchField: 'name', // 'name' | 'email' | 'employeeId'
  departmentFilter: 'All',
}

const employeesSlice = createSlice({
  name: 'employees',
  initialState,
  reducers: {
    addEmployee: {
      reducer(state, action) {
        state.list.push(action.payload)
      },
      prepare({ name, email, department, role, joinDate, employeeId }) {
        return {
          payload: {
            id: nanoid(6),
            employeeId,
            name,
            email,
            department,
            role,
            joinDate,
          },
        }
      },
    },
    updateEmployee(state, action) {
      const { id, changes } = action.payload
      const employee = state.list.find((emp) => emp.id === id)
      if (employee) {
        Object.assign(employee, changes)
      }
    },
    deleteEmployee(state, action) {
      state.list = state.list.filter((emp) => emp.id !== action.payload)
    },
    setSearchTerm(state, action) {
      state.searchTerm = action.payload
    },
    setSearchField(state, action) {
      state.searchField = action.payload
    },
    setDepartmentFilter(state, action) {
      state.departmentFilter = action.payload
    },
  },
})

export const {
  addEmployee,
  updateEmployee,
  deleteEmployee,
  setSearchTerm,
  setSearchField,
  setDepartmentFilter,
} = employeesSlice.actions

// Base selectors
export const selectAllEmployees = (state) => state.employees.list
export const selectSearchTerm = (state) => state.employees.searchTerm
export const selectSearchField = (state) => state.employees.searchField
export const selectDepartmentFilter = (state) => state.employees.departmentFilter
export const selectEmployeeById = (state, id) =>
  state.employees.list.find((emp) => emp.id === id)

// Memoized derived selector: applies department filter + search together
export const selectFilteredEmployees = createSelector(
  [selectAllEmployees, selectSearchTerm, selectSearchField, selectDepartmentFilter],
  (list, searchTerm, searchField, departmentFilter) => {
    let result = list

    if (departmentFilter !== 'All') {
      result = result.filter((emp) => emp.department === departmentFilter)
    }

    if (searchTerm.trim() !== '') {
      const term = searchTerm.trim().toLowerCase()
      result = result.filter((emp) => {
        const value = emp[searchField] ?? ''
        return value.toLowerCase().includes(term)
      })
    }

    return result
  }
)

export default employeesSlice.reducer
