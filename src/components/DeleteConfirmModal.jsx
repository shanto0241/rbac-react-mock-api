import React from 'react'
import { Dialog } from '@headlessui/react'

const DeleteConfirmModal = ({ isOpen, onClose, onConfirm, user }) => {
  if (!user) return null

  return (
    <Dialog open={isOpen} onClose={onClose} className="relative z-50">
      {/* Background overlay */}
      <div className="fixed inset-0 bg-black/30" aria-hidden="true" />

      {/* Full-screen container to center the panel */}
      <div className="fixed inset-0 flex items-center justify-center p-4">
        <Dialog.Panel className="mx-auto max-w-sm rounded-lg bg-white p-6 shadow-xl">
          <Dialog.Title className="text-lg font-medium text-gray-900 mb-4">
            Delete User
          </Dialog.Title>
          
          <Dialog.Description className="text-sm text-gray-500 mb-6">
            Are you sure you want to delete <strong>{user.name}</strong>? This action cannot be undone.
          </Dialog.Description>

          <div className="flex items-center justify-end space-x-3">
            <button
              onClick={onClose}
              className="btn-secondary"
            >
              Cancel
            </button>
            <button
              onClick={onConfirm}
              className="btn-danger"
            >
              Delete
            </button>
          </div>
        </Dialog.Panel>
      </div>
    </Dialog>
  )
}

export default DeleteConfirmModal
