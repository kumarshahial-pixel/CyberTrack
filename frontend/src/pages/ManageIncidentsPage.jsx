import { useEffect, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { Search, ExternalLink, ClipboardList } from 'lucide-react';
import DashboardLayout from '../layouts/DashboardLayout';
import { SeverityBadge, StatusBadge } from '../components/Badges';
import {
  INCIDENT_CATEGORIES,
  SEVERITY_LEVELS,
  INCIDENT_STATUSES,
  formatDate,
} from '../utils/constants';
import api from '../services/api';
import toast from 'react-hot-toast';

const ManageIncidentsPage = () => {
  const [incidents, setIncidents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    search: '',
    category: 'All',
    severity: 'All',
    status: 'All',
    sort: 'newest',
  });

  const fetchAllIncidents = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await api.get('/incidents', { params: filters });
      if (data.success) {
        setIncidents(data.incidents);
      }
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to load incidents');
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    fetchAllIncidents();
  }, [fetchAllIncidents]);

  return (
    <DashboardLayout
      title="Manage Incidents"
      subtitle="Search, filter, assign, and investigate all reported security incidents"
    >
      <div className="space-y-5">
        {/* Filter Bar */}
        <div className="p-4 rounded-2xl bg-[#081022] border border-slate-800 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3">
          <div className="relative lg:col-span-2">
            <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search ID, title, system..."
              value={filters.search}
              onChange={(e) => setFilters({ ...filters, search: e.target.value })}
              className="w-full pl-10 pr-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-sm text-white focus:border-cyan-500 focus:outline-none"
            />
          </div>

          <select
            value={filters.category}
            onChange={(e) => setFilters({ ...filters, category: e.target.value })}
            className="px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-sm text-white"
          >
            <option value="All">All Categories</option>
            {INCIDENT_CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>

          <select
            value={filters.severity}
            onChange={(e) => setFilters({ ...filters, severity: e.target.value })}
            className="px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-sm text-white"
          >
            <option value="All">All Severities</option>
            {SEVERITY_LEVELS.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>

          <select
            value={filters.status}
            onChange={(e) => setFilters({ ...filters, status: e.target.value })}
            className="px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-sm text-white"
          >
            <option value="All">All Statuses</option>
            {INCIDENT_STATUSES.map((st) => (
              <option key={st} value={st}>
                {st}
              </option>
            ))}
          </select>

          <select
            value={filters.sort}
            onChange={(e) => setFilters({ ...filters, sort: e.target.value })}
            className="px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-sm text-white"
          >
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
          </select>
        </div>

        {/* Table */}
        <div className="rounded-2xl bg-[#081022] border border-slate-800 overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between">
            <span className="text-sm font-semibold text-white flex items-center gap-2">
              <ClipboardList className="w-4 h-4 text-cyan-400" />
              Total Matching Cases: {incidents.length}
            </span>
          </div>

          {loading ? (
            <div className="p-8 text-center text-sm text-slate-400">
              Loading SOC incident queue...
            </div>
          ) : incidents.length === 0 ? (
            <div className="p-10 text-center text-sm text-slate-400">
              No incidents match your filter criteria.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-900/60 text-[11px] font-mono uppercase text-slate-400 border-b border-slate-800">
                    <th className="py-3 px-5">Incident ID</th>
                    <th className="py-3 px-5">Title</th>
                    <th className="py-3 px-5">Category</th>
                    <th className="py-3 px-5">Reporter</th>
                    <th className="py-3 px-5">Assigned To</th>
                    <th className="py-3 px-5">Severity</th>
                    <th className="py-3 px-5">Status</th>
                    <th className="py-3 px-5">Date</th>
                    <th className="py-3 px-5 text-right">Manage</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/70 text-sm">
                  {incidents.map((inc) => (
                    <tr key={inc._id} className="hover:bg-slate-900/40 transition">
                      <td className="py-3.5 px-5 font-mono text-xs text-cyan-400 font-semibold whitespace-nowrap">
                        {inc.incidentId}
                      </td>
                      <td className="py-3.5 px-5 text-white font-medium max-w-xs truncate">
                        {inc.title}
                      </td>
                      <td className="py-3.5 px-5 text-slate-300 whitespace-nowrap">
                        {inc.category}
                      </td>
                      <td className="py-3.5 px-5 text-slate-300 whitespace-nowrap">
                        {inc.reportedBy?.name || '—'}
                      </td>
                      <td className="py-3.5 px-5 text-slate-400 whitespace-nowrap">
                        {inc.assignedTo?.name || 'Unassigned'}
                      </td>
                      <td className="py-3.5 px-5 whitespace-nowrap">
                        <SeverityBadge severity={inc.severity} />
                      </td>
                      <td className="py-3.5 px-5 whitespace-nowrap">
                        <StatusBadge status={inc.status} />
                      </td>
                      <td className="py-3.5 px-5 text-slate-400 text-xs whitespace-nowrap">
                        {formatDate(inc.createdAt)}
                      </td>
                      <td className="py-3.5 px-5 text-right whitespace-nowrap">
                        <Link
                          to={`/incidents/${inc._id}`}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-cyan-500/15 text-cyan-300 border border-cyan-500/30 hover:bg-cyan-500/25 text-xs font-semibold transition"
                        >
                          Investigate <ExternalLink className="w-3 h-3" />
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default ManageIncidentsPage;
