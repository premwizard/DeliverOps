import React from 'react';

const ToastItem = ({ item }) => (
  <div className={`mb-2 px-4 py-2 rounded-lg shadow-sm text-sm ${item.type === 'error' ? 'bg-red-600 text-white' : 'bg-white dark:bg-gray-800 text-gray-900'}`}>
    {item.message}
  </div>
);

const Toasts = ({ items = [] }) => {
  return (
    <div className="fixed right-6 top-6 z-50 flex flex-col items-end">
      {items.map(i => <ToastItem key={i.id} item={i} />)}
    </div>
  );
};

export default Toasts;
