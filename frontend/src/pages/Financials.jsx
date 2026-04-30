import React, { useState } from 'react';
import WalletOverview from '../components/financials/WalletOverview';
import SettlementTable from '../components/financials/SettlementTable';
import IncentiveGraph from '../components/financials/IncentiveGraph';
import ExpenseUploadModal from '../components/financials/ExpenseUploadModal';
import Button from '../components/common/Button';
import { settleEmployee } from '../firebase/functions';

const Financials = () => {
  const [openExpense, setOpenExpense] = useState(false);
  const [settling, setSettling] = useState(false);
  const [message, setMessage] = useState('');

  async function handleTestSettle() {
    setMessage('');
    setSettling(true);
    try {
      // Replace with a real employeeId when testing
      const employeeId = 'TEST_EMPLOYEE_ID';
      const amount = 100;
      const res = await settleEmployee({ employeeId, amount });
      setMessage(JSON.stringify(res));
    } catch (err) {
      console.error(err);
      setMessage(err.message || 'Error');
    } finally {
      setSettling(false);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-extrabold">Financials</h1>
        <Button onClick={() => setOpenExpense(true)}>Upload Expense</Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <WalletOverview />
        <IncentiveGraph />
        <SettlementTable />
      </div>

      <div className="mt-6">
        <h2 className="text-lg font-medium">Admin actions (test)</h2>
        <p className="text-sm text-muted-foreground mb-2">Call the `settleEmployee` callable function for testing.</p>
        <div className="flex gap-2 items-center">
          <Button onClick={handleTestSettle} disabled={settling}>{settling ? 'Settling...' : 'Test Settle ₹100'}</Button>
          {message && <div className="text-sm text-slate-600">{message}</div>}
        </div>
      </div>

      <ExpenseUploadModal isOpen={openExpense} onClose={() => setOpenExpense(false)} />
    </div>
  );
};

export default Financials;
