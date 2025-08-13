import { create } from 'zustand'
import { userApi } from '../api/userApi'

export const useUserStore = create((set, get) => ({
  // State
  users: [],
  loading: false,
  error: null,
  filters: {
    role: '',
    status: ''
  },

  // Actions
  setLoading: (loading) => set({ loading }),
  setError: (error) => set({ error }),
  setFilters: (filters) => set({ filters }),

  fetchUsers: async () => {
    set({ loading: true, error: null })
    try {
      const users = await userApi.getUsers()
      set({ users, loading: false })
    } catch (error) {
      set({ error: error.message, loading: false })
    }
  },

  createUser: async (userData) => {
    set({ loading: true, error: null })
    try {
      const newUser = await userApi.createUser(userData)
      set(state => ({
        users: [...state.users, newUser],
        loading: false
      }))
    } catch (error) {
      set({ error: error.message, loading: false })
      throw error
    }
  },

  updateUser: async (id, userData) => {
    set({ loading: true, error: null })
    try {
      const updatedUser = await userApi.updateUser(id, userData)
      set(state => ({
        users: state.users.map(user => 
          user.id === id ? updatedUser : user
        ),
        loading: false
      }))
      
      // Notify UserContext about the update
      if (window.updateUserInContext) {
        window.updateUserInContext(id, updatedUser)
      }
    } catch (error) {
      set({ error: error.message, loading: false })
      throw error
    }
  },

  deleteUser: async (id) => {
    set({ loading: true, error: null })
    try {
      await userApi.deleteUser(id)
      set(state => ({
        users: state.users.filter(user => user.id !== id),
        loading: false
      }))
    } catch (error) {
      set({ error: error.message, loading: false })
      throw error
    }
  },

  getFilteredUsers: () => {
    const { users, filters } = get()
    return users.filter(user => {
      const roleMatch = !filters.role || user.role === filters.role
      const statusMatch = !filters.status || user.status === filters.status
      return roleMatch && statusMatch
    })
  },

  clearError: () => set({ error: null })
}))
