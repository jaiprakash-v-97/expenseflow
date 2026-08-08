import React from 'react';
import { Modal } from './Modal';
import { Button } from './Button';
import { AlertTriangle } from 'lucide-react';

interface DeleteConfirmationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title?: string;
  message?: string;
  isDeleting?: boolean;
}

export const DeleteConfirmationModal: React.FC<DeleteConfirmationModalProps> = ({
  isOpen,
  onClose,
  onConfirm,
  title = 'Delete Expense',
  message = 'Are you sure you want to delete this expense? This action cannot be undone.',
  isDeleting = false,
}) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title={title}>
      <div className="flex flex-col items-center p-4 text-center">
        <div className="mb-4 rounded-full bg-red-100 dark:bg-red-900/30 p-3 text-red-600 dark:text-red-400">
          <AlertTriangle size={32} />
        </div>
        <p className="mb-6 text-sm text-slate-500 dark:text-[#8B949E]">{message}</p>
        <div className="flex w-full gap-3">
          <Button variant="outline" className="w-full" onClick={onClose} disabled={isDeleting}>
            Cancel
          </Button>
          <Button variant="primary" className="w-full bg-red-600 hover:bg-red-700 focus:ring-red-500" onClick={onConfirm} isLoading={isDeleting}>
            Delete
          </Button>
        </div>
      </div>
    </Modal>
  );
};
