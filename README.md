# User Management System with Role-Based Access Control (RBAC)

A modern React.js application for managing users with full CRUD functionality and role-based access control.

## 🎯 Project Summary

This project demonstrates a complete **User Management System** with sophisticated **Role-Based Access Control (RBAC)** implementation. Built with modern React technologies, it showcases advanced state management, dynamic permission systems, and real-time user interface updates.

### 🏆 Key Achievements

- **Full CRUD Operations**: Complete Create, Read, Update, Delete functionality for user management
- **Dynamic RBAC System**: Real-time role-based permissions with immediate UI updates
- **Multi-User Testing Environment**: Built-in user switching for testing different permission scenarios
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Modern Architecture**: Clean separation of concerns with Context API and Zustand state management
- **Production-Ready**: Comprehensive error handling, loading states, and form validation


### Technical Implementation
- **Developed a full-stack user management system** using React 19, Zustand, and React Router with complete CRUD operations and real-time state synchronization
- **Implemented sophisticated Role-Based Access Control (RBAC)** with dynamic permission checking, allowing different user roles (Admin, Editor, Viewer) to access specific features based on their permissions
- **Built a multi-user testing environment** with real-time user switching capabilities, enabling seamless testing of different permission scenarios without authentication overhead
- **Architected a scalable state management solution** using Zustand for global state and React Context API for user session management, ensuring optimal performance and maintainability
- **Created a responsive, accessible UI** using Tailwind CSS and Headless UI components, implementing modern design patterns with loading states, error handling, and form validation

### Problem-Solving & Innovation
- **Designed an intuitive permission system** that automatically updates the user interface based on role changes, providing immediate visual feedback for permission modifications
- **Implemented a global state synchronization mechanism** between user context and data store, ensuring consistency across all components when user data is updated
- **Built a comprehensive filtering and search system** allowing users to efficiently find and manage large datasets with multiple filter criteria
- **Developed a modular component architecture** with reusable UI components, enabling rapid feature development and easy maintenance

### Technical Skills Demonstrated
- **Frontend Development**: React 19, JSX, Hooks (useState, useEffect, useContext), Custom Hooks
- **State Management**: Zustand, React Context API, Global State Synchronization
- **Routing & Navigation**: React Router DOM, Dynamic Routes, Route Protection
- **Styling & UI**: Tailwind CSS, Responsive Design, Component Libraries (Headless UI)
- **Build Tools**: Vite, ES Modules, Hot Module Replacement
- **Code Architecture**: Component Composition, Separation of Concerns, Clean Code Principles

## Features

### 🔐 Role-Based Access Control
- **Admin**: Full access to all features (create, read, update, delete users, manage roles)
- **Editor**: Can view, create, and edit users (cannot delete or manage roles)
- **Viewer**: Read-only access to user information

### 👥 User Management
- **Create**: Add new users with name, email, role, and status
- **Read**: View user list with filtering and search capabilities
- **Update**: Edit existing user information
- **Delete**: Remove users with confirmation modal

### 🎯 User Fields
- **Name**: Full name of the user
- **Email**: Email address (with validation)
- **Role**: Admin, Editor, or Viewer
- **Status**: Active, Suspended, or Invited
- **Created Date**: Automatically tracked

### 🔍 Filtering & Search
- Search users by name or email
- Filter by role (Admin, Editor, Viewer)
- Filter by status (Active, Suspended, Invited)
- Clear filters functionality

### 🎨 UI/UX Features
- Clean, responsive design using Tailwind CSS
- Loading states and error handling
- Confirmation modals for destructive actions
- Form validation with error messages
- Color-coded badges for roles and statuses

### 🧪 Testing Features
- **User Switcher**: Switch between different users to test various permission scenarios
- **Role Switcher**: Dynamically change current user's role to test permission changes
- **Real-time Updates**: See permission changes immediately reflected in the UI
- **Multi-user Environment**: Test with 4 different users (John Doe, Jane Smith, Admin User, Bob Wilson)

## Technology Stack

- **React 19.1.1** - Modern UI framework with latest features
- **React Router DOM 7.8.0** - Client-side routing with dynamic routes
- **Zustand 5.0.7** - Lightweight state management with TypeScript support
- **Tailwind CSS 3.4.0** - Utility-first CSS framework
- **Headless UI 2.2.7** - Accessible UI components
- **Vite 7.1.2** - Fast build tool and development server

## Project Structure

```
src/
├── api/
│   └── userApi.js          # Mock API for user operations
├── components/
│   ├── Header.jsx          # Navigation header with user info
│   ├── UserList.jsx        # Main user list with table
│   ├── UserForm.jsx        # Add/Edit user form
│   ├── UserDetails.jsx     # User detail view
│   ├── UserFilters.jsx     # Filtering component
│   ├── UserSwitcher.jsx    # User switching component
│   ├── RoleSwitcher.jsx    # Role switching component
│   ├── DeleteConfirmModal.jsx # Delete confirmation
│   ├── LoadingSpinner.jsx  # Loading indicator
│   └── ErrorMessage.jsx    # Error display
├── context/
│   └── UserContext.jsx     # User context for global state
├── store/
│   └── userStore.js        # Zustand store for state management
├── utils/
│   └── rbac.js            # Role-based access control utilities
├── App.jsx                # Main application component
├── main.jsx              # Application entry point
└── index.css             # Global styles
```

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd rbac
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:3000`

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## Usage

### Testing Different User Roles
1. **User Switcher**: Click "Switch User" in the top-right to change between different users
2. **Role Switcher**: Click "Switch Role" to dynamically change the current user's role
3. **Permission Testing**: Try different actions to see how permissions change based on role

### Viewing Users
- Navigate to the home page to see all users
- Use the search bar to find users by name or email
- Apply filters by role and status using the filter dropdowns

### Adding Users
1. Click the "Add User" button (only visible to Admin and Editor roles)
2. Fill in the required fields (name, email, role, status)
3. Click "Create User" to save

### Editing Users
1. Click "Edit" next to any user in the list (only visible to Admin and Editor roles)
2. Modify the user information
3. Click "Update User" to save changes

### Deleting Users
1. Click "Delete" next to any user in the list (only visible to Admin role)
2. Confirm the deletion in the modal
3. The user will be removed from the system

### Role Permissions

| Permission | Admin | Editor | Viewer |
|------------|-------|--------|--------|
| View Users | ✅ | ✅ | ✅ |
| Create Users | ✅ | ✅ | ❌ |
| Edit Users | ✅ | ✅ | ❌ |
| Delete Users | ✅ | ❌ | ❌ |
| Manage Roles | ✅ | ❌ | ❌ |
| Suspend Users | ✅ | ❌ | ❌ |

## API Integration

The application currently uses a mock API (`src/api/userApi.js`) that simulates real API calls with delays. To integrate with a real backend:

1. Replace the mock API calls in `userApi.js` with actual HTTP requests
2. Update the data structure to match your backend API
3. Add authentication headers and error handling as needed

## Customization

### Adding New Roles
1. Update the `ROLES` object in `src/utils/rbac.js`
2. Add permissions for the new role in the `PERMISSIONS` object
3. Update the UI components to handle the new role

### Adding New User Fields
1. Update the user data structure in the store and API
2. Modify the UserForm component to include the new field
3. Update the UserList and UserDetails components to display the new field

### Styling
The application uses Tailwind CSS for styling. Custom styles can be added in `src/index.css` or by modifying the Tailwind configuration in `tailwind.config.js`.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the ISC License.

## Support

For support or questions, please open an issue in the repository.
