import React from 'react'
import { Link } from 'react-router-dom'
import { useUser } from '../context/UserContext'

const Header = () => {
  const { currentUser } = useUser()

  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Link to="/" className="text-2xl font-bold text-primary-600">
              User Management System
            </Link>
            <nav className="hidden md:flex space-x-6">
              <Link 
                to="/" 
                className="text-gray-600 hover:text-primary-600 transition-colors duration-200"
              >
                Users
              </Link>
            </nav>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="text-right">
              <div className="text-sm font-medium text-gray-900">{currentUser.name}</div>
              <div className="text-xs text-gray-500">{currentUser.email}</div>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-xs text-gray-500">Role:</span>
              <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-gray-100 text-gray-800">
                {currentUser.role}
              </span>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header
