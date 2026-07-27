# Roster — Employee Management System (Redux Toolkit)

A React + Redux Toolkit app demonstrating global state and CRUD operations.

## Features

- **Employee CRUD** — add, view, update, and delete employees
- **Search** — by name, email, or employee ID (toggle via chips)
- **Department filter** — IT, HR, Finance, Marketing, Sales, Support
- All search/filter/CRUD state lives in a single Redux Toolkit slice

## Run it

```bash
npm install
npm run dev
```

Then open the printed local URL (usually http://localhost:5173).

## Where the Redux Toolkit logic lives

- `src/app/store.js` — `configureStore` setup
- `src/features/employees/employeesSlice.js` — `createSlice` with:
  - `addEmployee` (using `prepare` to generate an id with `nanoid`)
  - `updateEmployee`, `deleteEmployee`
  - `setSearchTerm`, `setSearchField`, `setDepartmentFilter`
  - `selectFilteredEmployees` — a memoized selector (`createSelector`) combining search + filter

## Project structure

```
src/
  app/store.js
  features/employees/employeesSlice.js
  components/
    EmployeeForm.jsx
    EmployeeTable.jsx
    SearchAndFilter.jsx
    Modal.jsx
  App.jsx
  main.jsx
  index.css
```

## Build for production

```bash
npm run build
```
