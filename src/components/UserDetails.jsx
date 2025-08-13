import React from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { useUserStore } from '../store/userStore'
import { ROLES, getStatusColor, getRoleColor, hasPermission } from '../utils/rbac'
import { useUser } from '../context/UserContext'

const UserDetails = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { users } = useUserStore()
  const { currentUser } = useUser()

  const user = users.find(u => u.id === parseInt(id))

  if (!user) {
    return (
      <div className="text-center py-12">
        <h2 className="text-xl font-semibold text-gray-900 mb-2">User Not Found</h2>
        <p className="text-gray-500 mb-4">The user you're looking for doesn't exist.</p>
        <Link to="/" className="btn-primary">
          Back to Users
        </Link>
      </div>
    )
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString()
  }

  const canEdit = hasPermission(currentUser.role, 'canEditUsers')
  const canDelete = hasPermission(currentUser.role, 'canDeleteUsers')

  return (
    <div className="max-w-2xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">User Details</h1>
          <p className="mt-1 text-sm text-gray-500">
            View user information and permissions
          </p>
        </div>
        
        <div className="flex items-center space-x-3">
          <Link to="/" className="btn-secondary">
            Back to Users
          </Link>
          
          {canEdit && (
            <Link
              to={`/users/${user.id}/edit`}
              className="btn-primary"
            >
              Edit User
            </Link>
          )}
        </div>
      </div>

      {/* User Information Card */}
      <div className="card p-6">
        <div className="space-y-6">
          {/* User Avatar and Basic Info */}
          <div className="flex items-center space-x-4">
            <div className="flex-shrink-0">
              <div className="h-16 w-16 rounded-full bg-primary-100 flex items-center justify-center">
                <span className="text-xl font-medium text-primary-600">
                  {user.name.charAt(0).toUpperCase()}
                </span>
              </div>
            </div>
            <div>
              <h2 className="text-xl font-semibold text-gray-900">{user.name}</h2>
              <p className="text-gray-500">{user.email}</p>
            </div>
          </div>

          {/* Role and Status */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Role
              </label>
              <span className={`inline-flex px-3 py-1 text-sm font-semibold rounded-full ${getRoleColor(user.role)}`}>
                {user.role}
              </span>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Status
              </label>
              <span className={`inline-flex px-3 py-1 text-sm font-semibold rounded-full ${getStatusColor(user.status)}`}>
                {user.status}
              </span>
            </div>
          </div>

          {/* Created Date */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Created
            </label>
            <p className="text-gray-900">{formatDate(user.createdAt)}</p>
          </div>

          {/* Permissions Section */}
          <div className="border-t border-gray-200 pt-6">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Permissions</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-3">
                <div className="flex items-center">
                  <div className={`w-2 h-2 rounded-full mr-3 ${user.role === ROLES.ADMIN ? 'bg-green-400' : 'bg-gray-300'}`}></div>
                  <span className="text-sm text-gray-700">View Users</span>
                </div>
                <div className="flex items-center">
                  <div className={`w-2 h-2 rounded-full mr-3 ${[ROLES.ADMIN, ROLES.EDITOR].includes(user.role) ? 'bg-green-400' : 'bg-gray-300'}`}></div>
                  <span className="text-sm text-gray-700">Create Users</span>
                </div>
                <div className="flex items-center">
                  <div className={`w-2 h-2 rounded-full mr-3 ${[ROLES.ADMIN, ROLES.EDITOR].includes(user.role) ? 'bg-green-400' : 'bg-gray-300'}`}></div>
                  <span className="text-sm text-gray-700">Edit Users</span>
                </div>
              </div>
              
              <div className="space-y-3">
                <div className="flex items-center">
                  <div className={`w-2 h-2 rounded-full mr-3 ${user.role === ROLES.ADMIN ? 'bg-green-400' : 'bg-gray-300'}`}></div>
                  <span className="text-sm text-gray-700">Delete Users</span>
                </div>
                <div className="flex items-center">
                  <div className={`w-2 h-2 rounded-full mr-3 ${user.role === ROLES.ADMIN ? 'bg-green-400' : 'bg-gray-300'}`}></div>
                  <span className="text-sm text-gray-700">Manage Roles</span>
                </div>
                <div className="flex items-center">
                  <div className={`w-2 h-2 rounded-full mr-3 ${user.role === ROLES.ADMIN ? 'bg-green-400' : 'bg-gray-300'}`}></div>
                  <span className="text-sm text-gray-700">Suspend Users</span>
                </div>
              </div>
            </div>
          </div>

          {/* Actions */}
          {(canEdit || canDelete) && (
            <div className="border-t border-gray-200 pt-6">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Actions</h3>
              <div className="flex items-center space-x-4">
                {canEdit && (
                  <Link
                    to={`/users/${user.id}/edit`}
                    className="btn-primary"
                  >
                    Edit User
                  </Link>
                )}
                
                {canDelete && (
                  <button
                    onClick={() => {
                      if (window.confirm(`Are you sure you want to delete ${user.name}?`)) {
                        // Handle delete
                        navigate('/')
                      }
                    }}
                    className="btn-danger"
                  >
                    Delete User
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default UserDetails
