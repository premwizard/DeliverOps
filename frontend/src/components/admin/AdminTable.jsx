import React from 'react';
import Button from '../common/Button';

const formatDate = (ts) => {
  if (!ts) return '-';
  try {
    const d = ts.toDate ? ts.toDate() : new Date(ts);
    return d.toLocaleString();
  } catch (e) {
    return String(ts);
  }
};

const AdminRow = ({ admin, onEditRole, onRemove, onDisable, isSelf }) => {
  return (
    <tr className="border-b last:border-b-0">
      <td className="px-4 py-3">{admin.displayName || admin.name || '—'}</td>
      <td className="px-4 py-3 break-all">{admin.email}</td>
      <td className="px-4 py-3">{admin.role}</td>
      <td className="px-4 py-3">{formatDate(admin.createdAt)}</td>
      <td className="px-4 py-3 flex gap-2">
        <select
          className="rounded-md border px-2 py-1"
          value={admin.role}
          onChange={(e) => onEditRole(admin.id, e.target.value)}
          disabled={isSelf}
        >
          <option value="admin">admin</option>
          <option value="manager">manager</option>
        </select>

        <Button variant="outline" size="sm" onClick={() => onDisable(admin.id)} disabled={isSelf}>
          Disable
        </Button>
        <Button variant="danger" size="sm" onClick={() => onRemove(admin.id)} disabled={isSelf}>
          Remove
        </Button>
      </td>
    </tr>
  );
};

const AdminCard = ({ admin, onEditRole, onRemove, onDisable, isSelf }) => (
  <div className="bg-background border border-border p-4 rounded-xl space-y-2">
    <div className="flex items-center justify-between">
      <div>
        <div className="font-bold">{admin.displayName || admin.name || '—'}</div>
        <div className="text-sm text-muted-foreground break-all">{admin.email}</div>
      </div>
      <div className="text-sm">{admin.role}</div>
    </div>
    <div className="text-xs text-muted-foreground">Created: {formatDate(admin.createdAt)}</div>
    <div className="flex gap-2 pt-2">
      <select className="rounded-md border px-2 py-1" value={admin.role} onChange={(e) => onEditRole(admin.id, e.target.value)} disabled={isSelf}>
        <option value="admin">admin</option>
        <option value="manager">manager</option>
      </select>
      <Button variant="outline" size="sm" onClick={() => onDisable(admin.id)} disabled={isSelf}>Disable</Button>
      <Button variant="danger" size="sm" onClick={() => onRemove(admin.id)} disabled={isSelf}>Remove</Button>
    </div>
  </div>
);

const AdminTable = ({ admins = [], loading, onEditRole, onRemove, onDisable, currentUserId }) => {
  if (loading) return <div className="text-center py-12">Loading admins…</div>;

  if (!admins || admins.length === 0) {
    return (
      <div className="text-center py-8">
        <div className="text-xl font-bold">No admins yet</div>
        <div className="text-sm text-muted-foreground">Add your first admin using the button above.</div>
      </div>
    );
  }

  return (
    <div>
      {/* Desktop table */}
      <div className="hidden sm:block">
        <table className="w-full table-auto">
          <thead>
            <tr className="text-left text-sm text-muted-foreground border-b">
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Email</th>
              <th className="px-4 py-3">Role</th>
              <th className="px-4 py-3">Created At</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {admins.map(a => (
              <AdminRow key={a.uid || a.id} admin={a} onEditRole={onEditRole} onRemove={onRemove} onDisable={onDisable} isSelf={currentUserId === (a.uid || a.id)} />
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile stacked cards */}
      <div className="sm:hidden grid gap-3">
        {admins.map(a => (
          <AdminCard key={a.uid || a.id} admin={a} onEditRole={onEditRole} onRemove={onRemove} onDisable={onDisable} isSelf={currentUserId === (a.uid || a.id)} />
        ))}
      </div>
    </div>
  );
};

export default AdminTable;
