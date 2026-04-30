import React from 'react';

const SettlementTable = () => {
  return (
    <div className="bg-card p-6 rounded-xl border border-border">
      <h3 className="font-bold">Settlement Table</h3>
      <p className="text-sm text-muted-foreground mb-4">Recent settlements and export options.</p>
      <div className="overflow-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-muted-foreground">
              <th className="p-2">Date</th>
              <th className="p-2">Amount</th>
              <th className="p-2">Status</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="p-2">2026-02-19</td>
              <td className="p-2">$1,200</td>
              <td className="p-2">Completed</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default SettlementTable;
