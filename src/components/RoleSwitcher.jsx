import React, { useState } from 'react'
import { ROLES } from '../utils/rbac'
import { useUser } from '../context/UserContext'

const RoleSwitcher = () => {
  const [isOpen, setIsOpen] = useState(false)
  const { currentUser, updateUserRole } = useUser()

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
        <span>Switch Role:</span>
        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${roleColors[currentUser.role]}`}>
          {currentUser.role}
        </span>
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-md shadow-lg z-50">
          <div className="py-1">
            {Object.values(ROLES).map((role) => (
              <button
                key={role}
                onClick={() => {
                  updateUserRole(role)
                  setIsOpen(false)
                }}
                className={`block w-full text-left px-4 py-2 text-sm hover:bg-gray-100 ${
                  currentUser.role === role ? 'bg-gray-100 font-medium' : ''
                }`}
              >
                <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${roleColors[role]}`}>
                  {role}
                </span>
                <span className="ml-2 text-gray-600">
                  {role === ROLES.ADMIN && 'Full access'}
                  {role === ROLES.EDITOR && 'Create & Edit'}
                  {role === ROLES.VIEWER && 'Read only'}
                </span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default RoleSwitcher
