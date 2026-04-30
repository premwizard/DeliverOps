import React, { useContext, useEffect, useState, useCallback } from 'react';
import { collection, query, where, onSnapshot, doc, updateDoc, deleteDoc } from 'firebase/firestore';
import { AuthContext } from '../context/AuthContext';
import { db } from '../firebase/firebase';
import Button from '../components/common/Button';
import AddAdminModal from '../components/admin/AddAdminModal';
import AdminTable from '../components/admin/AdminTable';
import { ToastContext } from '../context/ToastContext';

const Settings = () => {
	const { userProfile, userRole, currentUser } = useContext(AuthContext);
	const [admins, setAdmins] = useState([]);
	const [loading, setLoading] = useState(true);
	const [isAddOpen, setIsAddOpen] = useState(false);

	const canManage = userRole === 'superadmin';

	useEffect(() => {
		setLoading(true);
		// listen to users collection for admin roles
		const q = query(collection(db, 'users'), where('role', 'in', ['superadmin', 'admin']));
		const unsub = onSnapshot(q, (snap) => {
			const items = snap.docs.map(d => ({ id: d.id, ...d.data() }));
			setAdmins(items);
			setLoading(false);
		}, (err) => {
			console.error('Admin list snapshot error', err);
			setLoading(false);
		});

		return () => unsub();
	}, []);

	const { toast, confirm } = useContext(ToastContext);

	const handleEditRole = useCallback(async (id, role) => {
		if (!canManage) return toast({ message: 'Permission denied', type: 'error' });
		if (currentUser?.uid === id) return toast({ message: 'Cannot change your own role', type: 'error' });
		try {
			await updateDoc(doc(db, 'users', id), { role });
			toast({ message: 'Role updated', type: 'success' });
		} catch (err) {
			console.error(err);
			toast({ message: 'Failed to update role', type: 'error' });
		}
	}, [canManage, currentUser, toast]);

	const handleRemove = useCallback(async (id) => {
		if (!canManage) return toast({ message: 'Permission denied', type: 'error' });
		if (currentUser?.uid === id) return toast({ message: 'Cannot remove yourself', type: 'error' });
		const ok = await confirm({ title: 'Remove Admin', message: 'Remove this admin permanently?' });
		if (!ok) return;
		try {
			await deleteDoc(doc(db, 'users', id));
			toast({ message: 'Admin removed', type: 'success' });
		} catch (err) {
			console.error(err);
			toast({ message: 'Removal failed', type: 'error' });
		}
	}, [canManage, currentUser, toast, confirm]);

	const handleDisable = useCallback(async (id) => {
		if (!canManage) return toast({ message: 'Permission denied', type: 'error' });
		if (currentUser?.uid === id) return toast({ message: 'Cannot disable yourself', type: 'error' });
		try {
			await updateDoc(doc(db, 'users', id), { isActive: false });
			toast({ message: 'Admin disabled', type: 'success' });
		} catch (err) {
			console.error(err);
			toast({ message: 'Disable failed', type: 'error' });
		}
	}, [canManage, currentUser, toast]);

	return (
		<div className="space-y-6">
			<div className="flex items-center justify-between">
				<h1 className="text-3xl font-black uppercase tracking-tighter">Admin Management</h1>
				<div>
					<Button onClick={() => setIsAddOpen(true)} disabled={!canManage}>
						Add Admin
					</Button>
				</div>
			</div>

			<div className="bg-card p-6 rounded-2xl border border-border">
				<AdminTable
					admins={admins}
					loading={loading}
					onEditRole={handleEditRole}
					onRemove={handleRemove}
					onDisable={handleDisable}
					currentUserId={currentUser?.uid}
				/>
			</div>

			<AddAdminModal isOpen={isAddOpen} onClose={() => setIsAddOpen(false)} onCreated={() => setIsAddOpen(false)} />
		</div>
	);
};

export default Settings;
