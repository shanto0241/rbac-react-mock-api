import React, { createContext, useContext, useState, useEffect } from 'react'
import { ROLES } from '../utils/rbac'

const UserContext = createContext()

export const useUser = () => {
  const context = useContext(UserContext)
  if (!context) {
    throw new Error('useUser must be used within a UserProvider')
  }
  return context
}

export const UserProvider = ({ children }) => {
  // Available users to switch between
  const [availableUsers] = useState([
    {
      id: 1,
      name: 'John Doe',
      email: 'john.doe@example.com',
      role: ROLES.VIEWER
    },
    {
      id: 2,
      name: 'Jane Smith',
      email: 'jane.smith@example.com',
      role: ROLES.EDITOR
    },
    {
      id: 3,
      name: 'Admin User',
      email: 'admin@example.com',
      role: ROLES.ADMIN
    },
    {
      id: 4,
      name: 'Bob Wilson',
      email: 'bob.wilson@example.com',
      role: ROLES.VIEWER
    }
  ])

  const [currentUser, setCurrentUser] = useState(availableUsers[0])

  const updateUserRole = (newRole) => {
    setCurrentUser(prev => ({
      ...prev,
      role: newRole
    }))
  }

  const switchUser = (userId) => {
    const user = availableUsers.find(u => u.id === userId)
    if (user) {
      setCurrentUser(user)
    }
  }

  const updateUserInList = (userId, updatedUser) => {
    // Update the user in the available users list
    const updatedUsers = availableUsers.map(user => 
      user.id === userId ? { ...user, ...updatedUser } : user
    )
    
    // If the updated user is the current user, update current user too
    if (currentUser.id === userId) {
      setCurrentUser(prev => ({ ...prev, ...updatedUser }))
    }
  }

  // Expose updateUserInList globally for the user store
  useEffect(() => {
    window.updateUserInContext = updateUserInList
    return () => {
      delete window.updateUserInContext
    }
  }, [currentUser.id])

  const value = {
    currentUser,
    availableUsers,
    updateUserRole,
    switchUser,
    updateUserInList
  }

  return (
    <UserContext.Provider value={value}>
      {children}
    </UserContext.Provider>
  )
}
