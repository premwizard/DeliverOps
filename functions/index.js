/**
 * Cloud Functions for Delivery Admin - Financial Module
 * - onOrderDelivered: credit COD to employee wallet
 * - onExpenseApproved: credit wallet upon expense approval
 * - scheduledMonthlyIncentiveCalculation: monthly incentives
 * - onSettlement: process settlements
 * - createAuditLog helper
 *
 * Note: This file is a scaffold. Review, secure and deploy from functions/ with Firebase CLI.
 */
const functions = require('firebase-functions');
const admin = require('firebase-admin');

admin.initializeApp();
const db = admin.firestore();

// Helper: create audit log
async function createAuditLog({ actionType, performedBy, targetEmployee, amount = 0, metadata = {} }) {
  const docRef = db.collection('auditLogs').doc();
  await docRef.set({ actionType, performedBy, targetEmployee, amount, timestamp: admin.firestore.FieldValue.serverTimestamp(), metadata });
  return docRef.id;
}

// 1) onOrderDelivered - trigger when an order becomes Delivered
exports.onOrderDelivered = functions.firestore.document('orders/{orderId}').onUpdate(async (change, context) => {
  const before = change.before.data();
  const after = change.after.data();
  const orderId = context.params.orderId;

  // Only act on transition to Delivered
  if (before.status === 'Delivered' || after.status !== 'Delivered') return null;
  if (after.type !== 'COD') return null; // only COD

  const employeeId = after.assignedTo;
  const amount = Number(after.codAmount || 0);
  if (!employeeId || amount <= 0) return null;

  const employeeRef = db.collection('employees').doc(employeeId);
  const txRef = db.collection('walletTransactions').doc();

  return db.runTransaction(async (tx) => {
    const empSnap = await tx.get(employeeRef);
    if (!empSnap.exists) throw new Error('Employee not found');
    const emp = empSnap.data();
    const previous = Number(emp.walletBalance || 0);
    const updated = previous + amount;

    tx.update(employeeRef, { walletBalance: updated, totalCODCollected: (Number(emp.totalCODCollected || 0) + amount) });

    tx.set(txRef, {
      employeeId,
      orderId,
      type: 'COD_COLLECTED',
      amount,
      previousBalance: previous,
      newBalance: updated,
      createdBy: 'system',
      timestamp: admin.firestore.FieldValue.serverTimestamp()
    });

    await createAuditLog({ actionType: 'COD_COLLECTED', performedBy: 'system', targetEmployee: employeeId, amount, metadata: { orderId } });
    return true;
  });
});

// 2) onExpenseApproved - when an expense doc moves to Approved
exports.onExpenseApproved = functions.firestore.document('expenses/{expenseId}').onUpdate(async (change, context) => {
  const before = change.before.data();
  const after = change.after.data();
  const expenseId = context.params.expenseId;
  if (before.status === 'Approved' || after.status !== 'Approved') return null;

  const employeeId = after.employeeId;
  const amount = Number(after.amount || 0);
  if (!employeeId || amount <= 0) return null;

  const employeeRef = db.collection('employees').doc(employeeId);
  const txRef = db.collection('walletTransactions').doc();

  return db.runTransaction(async (tx) => {
    const empSnap = await tx.get(employeeRef);
    if (!empSnap.exists) throw new Error('Employee not found');
    const emp = empSnap.data();
    const previous = Number(emp.walletBalance || 0);
    const updated = previous + amount;

    tx.update(employeeRef, { walletBalance: updated });

    tx.set(txRef, {
      employeeId,
      expenseId,
      type: 'ADJUSTMENT',
      amount,
      previousBalance: previous,
      newBalance: updated,
      createdBy: 'system',
      timestamp: admin.firestore.FieldValue.serverTimestamp()
    });

    await createAuditLog({ actionType: 'EXPENSE_APPROVED', performedBy: 'system', targetEmployee: employeeId, amount, metadata: { expenseId } });
    return true;
  });
});

// 3) Scheduled monthly incentive calculation
exports.scheduledMonthlyIncentiveCalculation = functions.pubsub.schedule('0 2 1 * *')
  .timeZone('Asia/Kolkata')
  .onRun(async (context) => {
    // This scaffold will compute incentives for last month
    const now = new Date();
    const year = now.getUTCFullYear();
    const month = now.getUTCMonth(); // previous month index
    // Real implementation: load rules from `settings/incentives` and compute per employee
    console.log('Monthly incentive job running for', year, month);
    // Placeholder: nothing computed
    return null;
});

// 4) onSettlement - callable function to settle employee wallets (admin only expected)
exports.settleEmployee = functions.https.onCall(async (data, context) => {
  const { employeeId, amount, performedBy } = data;
  if (!context.auth) throw new functions.https.HttpsError('unauthenticated', 'Not signed in');

  // Basic role check - expects admin role stored in users collection
  const callerDoc = await db.collection('users').doc(context.auth.uid).get();
  const caller = callerDoc.data();
  if (!caller || caller.role !== 'superadmin') throw new functions.https.HttpsError('permission-denied', 'Only superadmin can settle');

  const empRef = db.collection('employees').doc(employeeId);
  const txRef = db.collection('walletTransactions').doc();

  return db.runTransaction(async (tx) => {
    const empSnap = await tx.get(empRef);
    if (!empSnap.exists) throw new functions.https.HttpsError('not-found', 'Employee not found');
    const emp = empSnap.data();
    const previous = Number(emp.walletBalance || 0);
    const settleAmt = Number(amount || 0);
    if (settleAmt <= 0) throw new functions.https.HttpsError('invalid-argument', 'Amount must be > 0');
    if (settleAmt > previous) throw new functions.https.HttpsError('failed-precondition', 'Insufficient balance');

    const updated = previous - settleAmt;
    tx.update(empRef, { walletBalance: updated, totalSettled: (Number(emp.totalSettled || 0) + settleAmt), lastSettlementDate: admin.firestore.FieldValue.serverTimestamp() });

    tx.set(txRef, {
      employeeId,
      type: 'SETTLEMENT',
      amount: settleAmt,
      previousBalance: previous,
      newBalance: updated,
      createdBy: context.auth.uid,
      timestamp: admin.firestore.FieldValue.serverTimestamp()
    });

    await createAuditLog({ actionType: 'SETTLEMENT', performedBy: context.auth.uid, targetEmployee: employeeId, amount: settleAmt });
    return { ok: true };
  });
});

// 5) Utility: createAuditLog callable
exports.createAuditLog = functions.https.onCall(async (data, context) => {
  if (!context.auth) throw new functions.https.HttpsError('unauthenticated', 'Not signed in');
  const { actionType, targetEmployee, amount = 0, metadata = {} } = data;
  const id = await createAuditLog({ actionType, performedBy: context.auth.uid, targetEmployee, amount, metadata });
  return { id };
});
