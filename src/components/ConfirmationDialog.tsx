import React from 'react';
import Modal from './Modal';

interface ConfirmationDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  message: string;
}

const ConfirmationDialog = ({ isOpen, onClose, onConfirm, title, message }: ConfirmationDialogProps) => {
  if (!isOpen) return null;
  return (
    <Modal isOpen={isOpen} onClose={onClose} title={title}>
      <p className="text-gray-600 mb-6">{message}</p>
      <div className="flex justify-end gap-4">
        <button onClick={onClose} className="px-4 py-2 font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200">
          Отмена
        </button>
        <button onClick={onConfirm} className="px-4 py-2 font-medium text-white bg-red-600 rounded-lg hover:bg-red-700">
          Подтвердить
        </button>
      </div>
    </Modal>
  );
};

export default ConfirmationDialog;