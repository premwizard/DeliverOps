import React from 'react';
import Modal from './Modal';

const Confirm = ({ open, title, message, onCancel, onConfirm }) => {
  return (
    <Modal isOpen={open} onClose={onCancel} title={title} footer={(
      <div>
        <button className="px-3 py-2 mr-2 rounded-md bg-gray-200" onClick={onCancel}>Cancel</button>
        <button className="px-3 py-2 rounded-md bg-primary text-white" onClick={onConfirm}>Confirm</button>
      </div>
    )}>
      <div>{message}</div>
    </Modal>
  );
};

export default Confirm;
