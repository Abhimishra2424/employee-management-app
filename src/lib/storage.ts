import { Employee } from '../types'

const STORAGE_KEY = 'employees'

export function loadEmployees(): Employee[] {
  const data = localStorage.getItem(STORAGE_KEY)
  return data ? JSON.parse(data) : []
}

export function saveEmployees(employees: Employee[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(employees))
}