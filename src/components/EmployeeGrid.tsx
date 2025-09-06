import React from 'react'
import { AgGridReact } from 'ag-grid-react'
import 'ag-grid-community/styles/ag-grid.css'
import 'ag-grid-community/styles/ag-theme-alpine.css'
import { Employee } from '../types'

const EmployeeGrid: React.FC<{ employees: Employee[] }> = ({ employees }) => {
  const columnDefs = [
    { headerName: 'Name', field: 'name', sortable: true, filter: true, minWidth: 150 },
    { headerName: 'Email', field: 'email', sortable: true, filter: true, minWidth: 200 },
    { headerName: 'Phone', field: 'phone', sortable: true, filter: true, minWidth: 150 },
    { headerName: 'Role', field: 'role', sortable: true, filter: true, minWidth: 120 },
    {
      headerName: 'Joining Date',
      field: 'joiningDate',
      sortable: true,
      filter: true,
      minWidth: 150,
      valueFormatter: (params: any) => {
        return params.value ? new Date(params.value).toLocaleDateString('en-US', {
          year: 'numeric',
          month: 'short',
          day: 'numeric'
        }) : ''
      }
    },
  ]

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-lg shadow-md mt-6">
      <h2 className="text-2xl font-semibold text-gray-800 mb-4">Employee List</h2>
      <div
        className="ag-theme-alpine"
        style={{ height: 400, width: '100%' }}
        role="grid"
        aria-label="Employee data grid"
      >
        <AgGridReact
          rowData={employees}
          columnDefs={columnDefs}
          pagination={true}
          paginationPageSize={10}
          rowSelection="single"
          domLayout="autoHeight"
          animateRows={true}
          defaultColDef={{
            resizable: true,
            filterParams: { debounceMs: 200 }
          }}
        />
      </div>
    </div>
  )
}

export default EmployeeGrid