import React, { useEffect } from 'react'
import { Routes, Route } from 'react-router-dom'
import { useUserStore } from './store/userStore'
import { UserProvider } from './context/UserContext'
import Header from './components/Header'
import UserList from './components/UserList'
import UserForm from './components/UserForm'
import UserDetails from './components/UserDetails'
import LoadingSpinner from './components/LoadingSpinner'
import ErrorMessage from './components/ErrorMessage'
import UserSwitcher from './components/UserSwitcher'
import RoleSwitcher from './components/RoleSwitcher'

function AppContent() {
  const { fetchUsers, loading, error } = useUserStore()

  useEffect(() => {
    fetchUsers()
  }, [fetchUsers])

  if (loading && !error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <LoadingSpinner />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        {/* User and Role Switchers for Testing */}
        <div className="mb-6 flex justify-end space-x-4">
          <UserSwitcher />
          <RoleSwitcher />
        </div>
        
        {error && <ErrorMessage message={error} />}
        
        <Routes>
          <Route path="/" element={<UserList />} />
          <Route path="/users/new" element={<UserForm />} />
          <Route path="/users/:id/edit" element={<UserForm />} />
          <Route path="/users/:id" element={<UserDetails />} />
        </Routes>
      </main>
    </div>
  )
}

function App() {
  return (
    <UserProvider>
      <AppContent />
    </UserProvider>
  )
}

export default App
