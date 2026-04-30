import React, { createContext, useCallback, useState } from 'react';
import Toasts from '../components/ui/Toasts';
import Modal from '../components/common/Modal';

export const ToastContext = createContext({
  toast: (opts) => {},
  confirm: async (opts) => false,
});

export const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);
  const [confirmState, setConfirmState] = useState(null);

  const toast = useCallback(({ message, type = 'info', timeout = 4000 }) => {
    const id = Math.random().toString(36).slice(2, 9);
    setToasts((t) => [...t, { id, message, type }] );
    if (timeout) setTimeout(() => setToasts((t) => t.filter(x => x.id !== id)), timeout);
  }, []);

  const confirm = useCallback((opts) => {
    return new Promise((resolve) => {
      setConfirmState({ ...opts, resolve });
    });
  }, []);

  const handleConfirm = (ok) => {
    if (confirmState?.resolve) confirmState.resolve(ok);
    setConfirmState(null);
  };

  return (
    <ToastContext.Provider value={{ toast, confirm }}>
      {children}
      <Toasts items={toasts} />

      <Modal
        isOpen={!!confirmState}
        onClose={() => handleConfirm(false)}
        title={confirmState?.title || 'Confirm'}
        footer={(
          <div>
            <button className="px-3 py-2 mr-2 rounded-md bg-gray-200" onClick={() => handleConfirm(false)}>Cancel</button>
            <button className="px-3 py-2 rounded-md bg-primary text-white" onClick={() => handleConfirm(true)}>Confirm</button>
          </div>
        )}
      >
        <div>{confirmState?.message}</div>
      </Modal>
    </ToastContext.Provider>
  );
};

export default ToastProvider;
