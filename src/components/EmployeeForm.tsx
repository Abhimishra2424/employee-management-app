import React from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { Employee } from '../types'

const schema = z.object({
  name: z.string().min(1, 'Name is required'),
  email: z.string().email('Invalid email address'),
  phone: z.string().optional(),
  role: z.string().min(1, 'Role is required'),
  joiningDate: z.string().refine((date) => new Date(date) <= new Date(), {
    message: 'Joining date must be today or in the past'
  })
})

type FormData = z.infer<typeof schema>

const EmployeeForm: React.FC<{ onAdd: (emp: Employee) => void }> = ({ onAdd }) => {
  const { register, handleSubmit, formState: { errors }, reset } = useForm<FormData>({
    resolver: zodResolver(schema)
  })

  const onSubmit = (data: FormData) => {
    onAdd(data)
    reset()
  }

  return (
    <div className="max-w-md mx-auto p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-2xl font-semibold text-gray-800 mb-6">Add New Employee</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" aria-label="Employee registration form">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Name</label>
          <input
            id="name"
            {...register('name')}
            placeholder="Enter name"
            className={`border p-3 w-full rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
              errors.name ? 'border-red-500' : 'border-gray-300'
            }`}
            aria-invalid={errors.name ? 'true' : 'false'}
            aria-describedby={errors.name ? 'name-error' : undefined}
          />
          {errors.name && (
            <p id="name-error" className="text-red-500 text-sm mt-1">{errors.name.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email</label>
          <input
            id="email"
            {...register('email')}
            placeholder="Enter email"
            className={`border p-3 w-full rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
              errors.email ? 'border-red-500' : 'border-gray-300'
            }`}
            aria-invalid={errors.email ? 'true' : 'false'}
            aria-describedby={errors.email ? 'email-error' : undefined}
          />
          {errors.email && (
            <p id="email-error" className="text-red-500 text-sm mt-1">{errors.email.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">Phone (optional)</label>
          <input
            id="phone"
            {...register('phone')}
            placeholder="Enter phone number"
            className="border p-3 w-full rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 border-gray-300"
            aria-describedby="phone-optional"
          />
          <span id="phone-optional" className="text-gray-500 text-sm">Optional</span>
        </div>

        <div>
          <label htmlFor="role" className="block text-sm font-medium text-gray-700 mb-1">Role</label>
          <select
            id="role"
            {...register('role')}
            className={`border p-3 w-full rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
              errors.role ? 'border-red-500' : 'border-gray-300'
            }`}
            aria-invalid={errors.role ? 'true' : 'false'}
            aria-describedby={errors.role ? 'role-error' : undefined}
          >
            <option value="">Select Role</option>
            <option value="Developer">Developer</option>
            <option value="Designer">Designer</option>
            <option value="Manager">Manager</option>
          </select>
          {errors.role && (
            <p id="role-error" className="text-red-500 text-sm mt-1">{errors.role.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="joiningDate" className="block text-sm font-medium text-gray-700 mb-1">Joining Date</label>
          <input
            id="joiningDate"
            type="date"
            {...register('joiningDate')}
            className={`border p-3 w-full rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
              errors.joiningDate ? 'border-red-500' : 'border-gray-300'
            }`}
            aria-invalid={errors.joiningDate ? 'true' : 'false'}
            aria-describedby={errors.joiningDate ? 'joiningDate-error' : undefined}
          />
          {errors.joiningDate && (
            <p id="joiningDate-error" className="text-red-500 text-sm mt-1">{errors.joiningDate.message}</p>
          )}
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-200"
          aria-label="Submit employee form"
        >
          Add Employee
        </button>
      </form>
    </div>
  )
}

export default EmployeeForm