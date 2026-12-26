import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FileText,
  Clock,
  Search,
  CheckCircle2,
  ShieldAlert,
  ArrowRight,
  ExternalLink,
} from 'lucide-react';
import DashboardLayout from '../layouts/DashboardLayout';
import { SeverityBadge, StatusBadge } from '../components/Badges';
import { formatDate } from '../utils/constants';
import api from '../services/api';
import toast from 'react-hot-toast';

const UserDashboardPage = () => {
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    investigating: 0,
    resolved: 0,
  });
  const [incidents, setIncidents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const { data } = await api.get('/incidents/my');
        if (data.success) {
          setStats(data.stats);
          setIncidents(data.incidents);
        }
      } catch (err) {
        toast.error(err.response?.data?.message || 'Failed to load dashboard');
      } finally {
        setLoading(false);
      }
    };
    fetchDashboard();
  }, []);

  const statCards = [
    {
      label: 'Total Incidents Reported',
      value: stats.total,
      icon: FileText,
      color: 'text-cyan-400',
      bg: 'bg-cyan-500/10 border-cyan-500/20',
    },
    {
      label: 'Pending Complaints',
      value: stats.pending,
      icon: Clock,
      color: 'text-amber-400',
      bg: 'bg-amber-500/10 border-amber-500/20',
    },
    {
      label: 'Investigating Incidents',
      value: stats.investigating,
      icon: Search,
      color: 'text-blue-400',
      bg: 'bg-blue-500/10 border-blue-500/20',
    },
    {
      label: 'Resolved Incidents',
      value: stats.resolved,
      icon: CheckCircle2,
      color: 'text-emerald-400',
      bg: 'bg-emerald-500/10 border-emerald-500/20',
    },
  ];

  return (
    <DashboardLayout
      title="Security Reporter Dashboard"
      subtitle="Monitor your submitted security incidents and investigation progress"
    >
      <div className="space-y-6">
        {/* Stat Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {statCards.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.label}
                className="p-5 rounded-2xl bg-[#081022] border border-slate-800 flex items-center justify-between"
              >
                <div>
                  <p className="text-xs font-medium text-slate-400">{card.label}</p>
                  <p className="text-3xl font-extrabold text-white mt-1.5">
                    {loading ? '—' : card.value}
                  </p>
                </div>
                <div
                  className={`w-12 h-12 rounded-xl border flex items-center justify-center ${card.bg} ${card.color}`}
                >
                  <Icon className="w-6 h-6" />
                </div>
              </div>
            );
          })}
        </div>

        {/* Quick Action Banner */}
        <div className="p-6 rounded-2xl bg-gradient-to-r from-[#0A162E] to-[#081022] border border-cyan-500/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="p-3 rounded-xl bg-cyan-500/15 border border-cyan-500/30 text-cyan-400 shrink-0">
              <ShieldAlert className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white">
                Spotted a suspicious email, malware, or unauthorized access?
              </h2>
              <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
                Submit a structured incident report immediately for SOC triage.
              </p>
            </div>
          </div>
          <Link
            to="/report-incident"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white text-sm font-semibold shrink-0 transition"
          >
            Report Incident
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Recent Incident Reports */}
        <div className="rounded-2xl bg-[#081022] border border-slate-800 overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-white">Recent Incident Reports</h2>
              <p className="text-xs text-slate-400">
                Latest submissions and live investigation status
              </p>
            </div>
            <Link
              to="/my-incidents"
              className="text-xs font-medium text-cyan-400 hover:text-cyan-300 flex items-center gap-1"
            >
              View All <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {loading ? (
            <div className="p-8 text-center text-sm text-slate-400">
              Loading your incident reports...
            </div>
          ) : incidents.length === 0 ? (
            <div className="p-10 text-center space-y-3">
              <p className="text-sm text-slate-400">
                You have not reported any security incidents yet.
              </p>
              <Link
                to="/report-incident"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-cyan-500/15 text-cyan-300 border border-cyan-500/30 text-xs font-semibold"
              >
                Submit Your First Report
              </Link>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-900/60 text-[11px] font-mono uppercase text-slate-400 border-b border-slate-800">
                    <th className="py-3 px-5">Incident ID</th>
                    <th className="py-3 px-5">Title</th>
                    <th className="py-3 px-5">Category</th>
                    <th className="py-3 px-5">Severity</th>
                    <th className="py-3 px-5">Status</th>
                    <th className="py-3 px-5">Reported</th>
                    <th className="py-3 px-5 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/70 text-sm">
                  {incidents.slice(0, 6).map((inc) => (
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
                          className="inline-flex items-center gap-1 text-xs font-semibold text-cyan-400 hover:text-cyan-300"
                        >
                          Track <ExternalLink className="w-3.5 h-3.5" />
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

export default UserDashboardPage;
