import React, { useEffect, useState } from 'react'
import { SignedIn, SignedOut, SignInButton, UserButton } from '@clerk/clerk-react'
import EmployeeForm from './components/EmployeeForm'
import EmployeeGrid from './components/EmployeeGrid'
import { loadEmployees, saveEmployees } from './lib/storage'
import { Employee } from './types'

const App: React.FC = () => {
  const [employees, setEmployees] = useState<Employee[]>([])
  const [isLoading, setIsLoading] = useState<boolean>(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    try {
      setIsLoading(true)
      const loadedEmployees = loadEmployees()
      setEmployees(loadedEmployees)
    } catch (err) {
      setError('Failed to load employee data. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }, [])

  const addEmployee = (emp: Employee) => {
    try {
      const updated = [...employees, emp]
      setEmployees(updated)
      saveEmployees(updated)
    } catch (err) {
      setError('Failed to save employee data. Please try again.')
    }
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <h1 className="text-3xl font-bold text-gray-800">Employee Management Dashboard</h1>
          <SignedIn>
            <UserButton
              appearance={{
                elements: {
                  userButtonAvatarBox: 'w-10 h-10',
                },
              }}
            />
          </SignedIn>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <SignedOut>
          <div className="flex justify-center items-center h-[calc(100vh-4rem)]">
            <div className="bg-white p-8 rounded-lg shadow-lg max-w-md w-full text-center">
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">Welcome to Employee Management</h2>
              <p className="text-gray-600 mb-6">Sign in to manage your employee records securely.</p>
              <SignInButton>
                <button
                  className="bg-blue-600 text-white px-6 py-3 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition duration-200 w-full"
                  aria-label="Sign in to access the Employee Management Dashboard"
                >
                  Sign In
                </button>
              </SignInButton>
            </div>
          </div>
        </SignedOut>

        <SignedIn>
          {error && (
            <div
              className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 mb-6 rounded-md"
              role="alert"
            >
              {error}
            </div>
          )}

          {isLoading ? (
            <div className="flex justify-center items-center h-64">
              <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-600"></div>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <section aria-labelledby="employee-form-heading" className="lg:col-span-1">
                <h2 id="employee-form-heading" className="sr-only">Employee Form</h2>
                <EmployeeForm onAdd={addEmployee} />
              </section>
              <section aria-labelledby="employee-grid-heading" className="lg:col-span-2">
                <h2 className="text-xl font-semibold text-gray-800 mb-4">All Employees</h2>
                <EmployeeGrid employees={employees} />
              </section>
            </div>
          )}
        </SignedIn>
      </main>
    </div>
  )
}

export default App