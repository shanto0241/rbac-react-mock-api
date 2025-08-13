import React, { useState } from 'react'
import { ROLES } from '../utils/rbac'
import { useUser } from '../context/UserContext'

const UserSwitcher = () => {
  const [isOpen, setIsOpen] = useState(false)
  const { currentUser, availableUsers, switchUser } = useUser()

  const roleColors = {
    [ROLES.ADMIN]: 'bg-purple-100 text-purple-800',
    [ROLES.EDITOR]: 'bg-blue-100 text-blue-800',
    [ROLES.VIEWER]: 'bg-gray-100 text-gray-800'
  }

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center space-x-2 px-3 py-2 text-sm bg-white border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-primary-500"
      >
        <span>Switch User:</span>
        <div className="flex items-center space-x-2">
          <div className="w-6 h-6 rounded-full bg-primary-100 flex items-center justify-center">
            <span className="text-xs font-medium text-primary-600">
              {currentUser.name.charAt(0).toUpperCase()}
            </span>
          </div>
          <span className="text-sm font-medium text-gray-900">{currentUser.name}</span>
        </div>
        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${roleColors[currentUser.role]}`}>
          {currentUser.role}
        </span>
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-64 bg-white border border-gray-200 rounded-md shadow-lg z-50">
          <div className="py-1">
            <div className="px-4 py-2 text-xs font-medium text-gray-500 uppercase tracking-wider border-b border-gray-100">
              Available Users
            </div>
            {availableUsers.map((user) => (
              <button
                key={user.id}
                onClick={() => {
                  switchUser(user.id)
                  setIsOpen(false)
                }}
                className={`block w-full text-left px-4 py-3 text-sm hover:bg-gray-50 ${
                  currentUser.id === user.id ? 'bg-primary-50 border-l-2 border-primary-500' : ''
                }`}
              >
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 rounded-full bg-primary-100 flex items-center justify-center">
                    <span className="text-sm font-medium text-primary-600">
                      {user.name.charAt(0).toUpperCase()}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center space-x-2">
                      <span className="font-medium text-gray-900 truncate">{user.name}</span>
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${roleColors[user.role]}`}>
                        {user.role}
                      </span>
                    </div>
                    <div className="text-xs text-gray-500 truncate">{user.email}</div>
                  </div>
                  {currentUser.id === user.id && (
                    <svg className="w-4 h-4 text-primary-600" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  )}
                </div>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default UserSwitcher
