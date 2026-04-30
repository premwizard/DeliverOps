import React from 'react';
import Modal from '../../components/common/Modal';

const ExpenseUploadModal = ({ isOpen, onClose }) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Upload Expense" footer={(
      <div>
        <button className="px-3 py-2 rounded-md bg-gray-200" onClick={onClose}>Cancel</button>
        <button className="px-3 py-2 rounded-md bg-primary text-white">Upload</button>
      </div>
    )}>
      <div className="space-y-4">
        <div className="h-40 border-2 border-dashed rounded-lg flex items-center justify-center text-muted-foreground">Drag & drop receipts here</div>
        <div className="text-sm text-muted-foreground">Supported types: JPG, PNG, PDF. Max 10MB.</div>
      </div>
    </Modal>
  );
};

export default ExpenseUploadModal;
