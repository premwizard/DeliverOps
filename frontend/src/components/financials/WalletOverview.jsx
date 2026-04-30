import React from 'react';

const WalletOverview = () => {
  return (
    <div className="bg-card p-6 rounded-xl border border-border">
      <h3 className="font-bold">Wallet Overview</h3>
      <p className="text-sm text-muted-foreground">Total balance, pending settlements and quick actions.</p>
      <div className="mt-4 grid grid-cols-1 gap-3">
        <div className="p-4 bg-white dark:bg-gray-900 rounded-lg shadow-sm">Balance: <strong>$12,430</strong></div>
        <div className="p-4 bg-white dark:bg-gray-900 rounded-lg shadow-sm">Pending: <strong>$1,200</strong></div>
      </div>
    </div>
  );
};

export default WalletOverview;
