import { useEffect, useState } from 'react';
import { Users, Shield, UserCheck, Ban, CheckCircle } from 'lucide-react';
import DashboardLayout from '../layouts/DashboardLayout';
import { formatDate } from '../utils/constants';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import toast from 'react-hot-toast';

const UserManagementPage = () => {
  const { user: currentUser } = useAuth();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchUsers = async () => {
    try {
      const { data } = await api.get('/users');
      if (data.success) {
        setUsers(data.users);
      }
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to load users');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleRoleToggle = async (targetUser) => {
    const newRole = targetUser.role === 'admin' ? 'user' : 'admin';
    try {
      const { data } = await api.put(`/users/${targetUser._id}`, { role: newRole });
      if (data.success) {
        toast.success(`Updated ${targetUser.name}'s role to ${newRole}`);
        fetchUsers();
      }
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update role');
    }
  };

  const handleStatusToggle = async (targetUser) => {
    try {
      const { data } = await api.put(`/users/${targetUser._id}`, {
        isActive: !targetUser.isActive,
      });
      if (data.success) {
        toast.success(
          `${targetUser.name} is now ${!targetUser.isActive ? 'active' : 'deactivated'}`
        );
        fetchUsers();
      }
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update status');
    }
  };

  return (
    <DashboardLayout
      title="User Management"
      subtitle="Manage reporter and administrator accounts, roles, and access status"
    >
      <div className="rounded-2xl bg-[#081022] border border-slate-800 overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between">
          <span className="text-sm font-semibold text-white flex items-center gap-2">
            <Users className="w-4 h-4 text-cyan-400" />
            Registered Accounts ({users.length})
          </span>
        </div>

        {loading ? (
          <div className="p-8 text-center text-sm text-slate-400">
            Loading user directory...
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-900/60 text-[11px] font-mono uppercase text-slate-400 border-b border-slate-800">
                  <th className="py-3 px-5">User</th>
                  <th className="py-3 px-5">Department</th>
                  <th className="py-3 px-5">Role</th>
                  <th className="py-3 px-5">Incidents</th>
                  <th className="py-3 px-5">Status</th>
                  <th className="py-3 px-5">Joined</th>
                  <th className="py-3 px-5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/70 text-sm">
                {users.map((u) => {
                  const isSelf = u._id === currentUser?._id;
                  return (
                    <tr key={u._id} className="hover:bg-slate-900/40 transition">
                      <td className="py-3.5 px-5">
                        <p className="font-semibold text-white">{u.name}</p>
                        <p className="text-xs text-slate-400">{u.email}</p>
                      </td>
                      <td className="py-3.5 px-5 text-slate-300">{u.department}</td>
                      <td className="py-3.5 px-5">
                        <span
                          className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-mono uppercase border ${
                            u.role === 'admin'
                              ? 'bg-cyan-500/15 text-cyan-300 border-cyan-500/30'
                              : 'bg-blue-500/15 text-blue-300 border-blue-500/30'
                          }`}
                        >
                          {u.role === 'admin' ? (
                            <Shield className="w-3 h-3" />
                          ) : (
                            <UserCheck className="w-3 h-3" />
                          )}
                          {u.role}
                        </span>
                      </td>
                      <td className="py-3.5 px-5 font-mono text-slate-300">
                        {u.incidentCount}
                      </td>
                      <td className="py-3.5 px-5">
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-xs font-medium border ${
                            u.isActive
                              ? 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30'
                              : 'bg-rose-500/15 text-rose-400 border-rose-500/30'
                          }`}
                        >
                          {u.isActive ? 'Active' : 'Deactivated'}
                        </span>
                      </td>
                      <td className="py-3.5 px-5 text-xs text-slate-400 whitespace-nowrap">
                        {formatDate(u.createdAt)}
                      </td>
                      <td className="py-3.5 px-5 text-right whitespace-nowrap space-x-2">
                        {!isSelf && (
                          <>
                            <button
                              onClick={() => handleRoleToggle(u)}
                              className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-cyan-300 border border-slate-700 transition"
                            >
                              Make {u.role === 'admin' ? 'User' : 'Admin'}
                            </button>
                            <button
                              onClick={() => handleStatusToggle(u)}
                              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs border transition ${
                                u.isActive
                                  ? 'bg-rose-500/10 text-rose-300 border-rose-500/30 hover:bg-rose-500/20'
                                  : 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30 hover:bg-emerald-500/20'
                              }`}
                            >
                              {u.isActive ? (
                                <>
                                  <Ban className="w-3 h-3" /> Deactivate
                                </>
                              ) : (
                                <>
                                  <CheckCircle className="w-3 h-3" /> Activate
                                </>
                              )}
                            </button>
                          </>
                        )}
                        {isSelf && (
                          <span className="text-xs text-slate-500 font-mono">
                            Current Session
                          </span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default UserManagementPage;
