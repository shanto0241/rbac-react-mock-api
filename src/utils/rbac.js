// Role definitions and permissions
export const ROLES = {
  ADMIN: 'Admin',
  EDITOR: 'Editor',
  VIEWER: 'Viewer'
}

export const STATUSES = {
  ACTIVE: 'Active',
  SUSPENDED: 'Suspended',
  INVITED: 'Invited'
}

// Permissions for each role
export const PERMISSIONS = {
  [ROLES.ADMIN]: {
    canViewUsers: true,
    canCreateUsers: true,
    canEditUsers: true,
    canDeleteUsers: true,
    canManageRoles: true,
    canSuspendUsers: true
  },
  [ROLES.EDITOR]: {
    canViewUsers: true,
    canCreateUsers: true,
    canEditUsers: true,
    canDeleteUsers: false,
    canManageRoles: false,
    canSuspendUsers: false
  },
  [ROLES.VIEWER]: {
    canViewUsers: true,
    canCreateUsers: false,
    canEditUsers: false,
    canDeleteUsers: false,
    canManageRoles: false,
    canSuspendUsers: false
  }
}

// Check if user has specific permission
export const hasPermission = (userRole, permission) => {
  const rolePermissions = PERMISSIONS[userRole]
  return rolePermissions ? rolePermissions[permission] : false
}

// Get all permissions for a role
export const getRolePermissions = (role) => {
  return PERMISSIONS[role] || {}
}

// Get status badge color
export const getStatusColor = (status) => {
  switch (status) {
    case STATUSES.ACTIVE:
      return 'bg-green-100 text-green-800'
    case STATUSES.SUSPENDED:
      return 'bg-red-100 text-red-800'
    case STATUSES.INVITED:
      return 'bg-yellow-100 text-yellow-800'
    default:
      return 'bg-gray-100 text-gray-800'
  }
}

// Get role badge color
export const getRoleColor = (role) => {
  switch (role) {
    case ROLES.ADMIN:
      return 'bg-purple-100 text-purple-800'
    case ROLES.EDITOR:
      return 'bg-blue-100 text-blue-800'
    case ROLES.VIEWER:
      return 'bg-gray-100 text-gray-800'
    default:
      return 'bg-gray-100 text-gray-800'
  }
}
