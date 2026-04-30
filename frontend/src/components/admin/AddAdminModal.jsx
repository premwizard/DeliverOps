import React, { useState, useContext } from 'react';
import Modal from '../common/Modal';
import Input from '../common/Input';
import Button from '../common/Button';
import { AuthContext } from '../../context/AuthContext';
import { db } from '../../firebase/firebase';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { ToastContext } from '../../context/ToastContext';

const API_KEY = import.meta.env.VITE_FIREBASE_API_KEY;

const createUserViaREST = async (email, password) => {
  // Use Identity Toolkit signUp endpoint to create user without changing current auth state
  const url = `https://identitytoolkit.googleapis.com/v1/accounts:signUp?key=${API_KEY}`;
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password, returnSecureToken: false }),
  });

  const data = await res.json();
  if (!res.ok) {
    const err = data?.error?.message || 'UNKNOWN_ERROR';
    const e = new Error(err);
    e.code = err;
    throw e;
  }

  // response contains localId
  return data.localId;
};

const AddAdminModal = ({ isOpen, onClose, onCreated }) => {
  const { userRole } = useContext(AuthContext);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('admin');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const canCreate = userRole === 'superadmin';
  const { toast } = useContext(ToastContext);

  const reset = () => { setName(''); setEmail(''); setPassword(''); setRole('admin'); setError(null); };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    if (!canCreate) return setError('Permission denied');
    setLoading(true);
    try {
      const uid = await createUserViaREST(email, password);

      const profile = {
        uid,
        name: name || email.split('@')[0],
        displayName: name || email.split('@')[0],
        email,
        role,
        createdAt: serverTimestamp(),
        isActive: true,
      };

      await setDoc(doc(db, 'users', uid), profile);

      reset();
      onCreated && onCreated();
      onClose && onClose();
      toast({ message: 'Admin created successfully', type: 'success' });
    } catch (err) {
      console.error('Add admin error', err);
      const code = err.code || err.message || 'UNKNOWN';
      if (code.includes('EMAIL_EXISTS') || code.includes('email')) setError('Email already in use');
      else if (code.includes('WEAK_PASSWORD') || password.length < 6) setError('Weak password (min 6 chars)');
      else setError('Failed to create admin: ' + code);
      toast({ message: `Failed: ${code}`, type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Add Admin" footer={(
      <div>
        <Button variant="ghost" onClick={onClose}>Cancel</Button>
        <Button onClick={handleSubmit} disabled={loading} className="ml-2">Create</Button>
      </div>
    )}>
      <form onSubmit={handleSubmit} className="space-y-4">
        {!canCreate && <div className="text-sm text-destructive">Only Super Admin can create new admins.</div>}
        <Input label="Name" value={name} onChange={(e) => setName(e.target.value)} />
        <Input label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <Input label="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        <div>
          <label className="text-sm font-medium mb-2 block">Role</label>
          <select value={role} onChange={(e) => setRole(e.target.value)} className="w-full rounded-md border px-3 py-2">
            <option value="admin">admin</option>
            <option value="manager">manager</option>
          </select>
        </div>
        {error && <div className="text-sm text-destructive">{error}</div>}
      </form>
    </Modal>
  );
};

export default AddAdminModal;
