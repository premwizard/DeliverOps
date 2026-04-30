import { getFunctions, httpsCallable } from 'firebase/functions';
import { getApp } from 'firebase/app';

// Helper to call Cloud Functions (callables)
export function getCallable(name) {
  try {
    const app = getApp();
    const functions = getFunctions(app);
    return httpsCallable(functions, name);
  } catch (err) {
    console.error('Firebase Functions not initialized', err);
    throw err;
  }
}

export async function settleEmployee({ employeeId, amount }) {
  const fn = getCallable('settleEmployee');
  const res = await fn({ employeeId, amount });
  return res.data;
}
