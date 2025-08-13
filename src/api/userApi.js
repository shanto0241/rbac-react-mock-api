import { ROLES, STATUSES } from '../utils/rbac.js'

let users = [
  { id: 1, name: 'John Doe', email: 'john.doe@example.com', role: ROLES.VIEWER, status: STATUSES.ACTIVE, createdAt: '2024-01-15T10:30:00Z' },
  { id: 2, name: 'Jane Smith', email: 'jane.smith@example.com', role: ROLES.EDITOR, status: STATUSES.ACTIVE, createdAt: '2024-01-16T14:20:00Z' },
  { id: 3, name: 'Admin User', email: 'admin@example.com', role: ROLES.ADMIN, status: STATUSES.ACTIVE, createdAt: '2024-01-10T09:15:00Z' },
  { id: 4, name: 'Bob Wilson', email: 'bob.wilson@example.com', role: ROLES.VIEWER, status: STATUSES.ACTIVE, createdAt: '2024-01-18T16:45:00Z' },
  { id: 5, name: 'Alice Johnson', email: 'alice.johnson@example.com', role: ROLES.EDITOR, status: STATUSES.SUSPENDED, createdAt: '2024-01-20T11:30:00Z' },
  { id: 6, name: 'Charlie Brown', email: 'charlie.brown@example.com', role: ROLES.VIEWER, status: STATUSES.INVITED, createdAt: '2024-01-22T13:20:00Z' },
  { id: 7, name: 'Diana Prince', email: 'diana.prince@example.com', role: ROLES.ADMIN, status: STATUSES.ACTIVE, createdAt: '2024-01-12T08:45:00Z' },
  { id: 8, name: 'Eve Adams', email: 'eve.adams@example.com', role: ROLES.EDITOR, status: STATUSES.ACTIVE, createdAt: '2024-01-25T15:10:00Z' }
]

// Simulate API delay
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms))

export const userApi = {
  // Get all users
  getUsers: async () => {
    await delay(500)
    return [...users]
  },

  // Get user by ID
  getUser: async (id) => {
    await delay(300)
    const user = users.find(u => u.id === id)
    if (!user) {
      throw new Error('User not found')
    }
    return user
  },

  // Create new user
  createUser: async (userData) => {
    await delay(800)
    const newUser = {
      id: Math.max(...users.map(u => u.id)) + 1,
      ...userData,
      createdAt: new Date().toISOString()
    }
    users.push(newUser)
    return newUser
  },

  // Update user
  updateUser: async (id, userData) => {
    await delay(600)
    const userIndex = users.findIndex(u => u.id === id)
    if (userIndex === -1) {
      throw new Error('User not found')
    }
    
    const updatedUser = {
      ...users[userIndex],
      ...userData
    }
    users[userIndex] = updatedUser
    return updatedUser
  },

  // Delete user
  deleteUser: async (id) => {
    await delay(400)
    const userIndex = users.findIndex(u => u.id === id)
    if (userIndex === -1) {
      throw new Error('User not found')
    }
    users.splice(userIndex, 1)
    return { success: true }
  }
}
