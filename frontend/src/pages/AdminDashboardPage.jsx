import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ShieldAlert,
  AlertOctagon,
  Search,
  CheckCircle2,
  Activity,
  ExternalLink,
  BarChart3,
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import DashboardLayout from '../layouts/DashboardLayout';
import { SeverityBadge, StatusBadge } from '../components/Badges';
import { formatDate } from '../utils/constants';
import api from '../services/api';
import toast from 'react-hot-toast';

const PIE_COLORS = ['#10B981', '#F59E0B'];

const AdminDashboardPage = () => {
  const [summary, setSummary] = useState({
    totalIncidents: 0,
    openIncidents: 0,
    criticalIncidents: 0,
    underInvestigation: 0,
    resolvedIncidents: 0,
  });
  const [charts, setCharts] = useState({
    bySeverity: [],
    resolvedVsUnresolved: [],
  });
  const [recentIncidents, setRecentIncidents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadAdminData = async () => {
      try {
        const [analyticsRes, incRes] = await Promise.all([
          api.get('/analytics'),
          api.get('/incidents'),
        ]);
        if (analyticsRes.data.success) {
          setSummary(analyticsRes.data.summary);
          setCharts(analyticsRes.data.charts);
        }
        if (incRes.data.success) {
          setRecentIncidents(incRes.data.incidents.slice(0, 6));
        }
      } catch (err) {
        toast.error(err.response?.data?.message || 'Failed to load SOC dashboard');
      } finally {
        setLoading(false);
      }
    };
    loadAdminData();
  }, []);

  const cards = [
    {
      label: 'Total Incidents',
      value: summary.totalIncidents,
      icon: Activity,
      color: 'text-cyan-400',
      bg: 'bg-cyan-500/10 border-cyan-500/20',
    },
    {
      label: 'Open Incidents',
      value: summary.openIncidents,
      icon: ShieldAlert,
      color: 'text-amber-400',
      bg: 'bg-amber-500/10 border-amber-500/20',
    },
    {
      label: 'Critical Incidents',
      value: summary.criticalIncidents,
      icon: AlertOctagon,
      color: 'text-rose-400',
      bg: 'bg-rose-500/10 border-rose-500/20',
    },
    {
      label: 'Under Investigation',
      value: summary.underInvestigation,
      icon: Search,
      color: 'text-blue-400',
      bg: 'bg-blue-500/10 border-blue-500/20',
    },
    {
      label: 'Resolved Incidents',
      value: summary.resolvedIncidents,
      icon: CheckCircle2,
      color: 'text-emerald-400',
      bg: 'bg-emerald-500/10 border-emerald-500/20',
    },
  ];

  return (
    <DashboardLayout
      title="SOC Administrator Dashboard"
      subtitle="Enterprise threat overview, active investigations, and live telemetry"
    >
      <div className="space-y-6">
        {/* 5 KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {cards.map((c) => {
            const Icon = c.icon;
            return (
              <div
                key={c.label}
                className="p-4 rounded-2xl bg-[#081022] border border-slate-800 flex items-center justify-between"
              >
                <div>
                  <p className="text-xs text-slate-400">{c.label}</p>
                  <p className="text-2xl font-extrabold text-white mt-1">
                    {loading ? '—' : c.value}
                  </p>
                </div>
                <div
                  className={`w-10 h-10 rounded-xl border flex items-center justify-center ${c.bg} ${c.color}`}
                >
                  <Icon className="w-5 h-5" />
                </div>
              </div>
            );
          })}
        </div>

        {/* Charts Row */}
        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 p-6 rounded-2xl bg-[#081022] border border-slate-800">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-sm font-bold text-white">Incidents by Severity</h2>
                <p className="text-xs text-slate-400">Live MongoDB severity breakdown</p>
              </div>
              <Link
                to="/admin/analytics"
                className="text-xs text-cyan-400 hover:text-cyan-300 flex items-center gap-1"
              >
                <BarChart3 className="w-3.5 h-3.5" /> Full Analytics
              </Link>
            </div>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={charts.bySeverity}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" />
                  <XAxis dataKey="name" stroke="#94A3B8" fontSize={12} />
                  <YAxis stroke="#94A3B8" fontSize={12} allowDecimals={false} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#0F172A',
                      border: '1px solid #334155',
                      borderRadius: '10px',
                      color: '#F8FAFC',
                    }}
                  />
                  <Bar dataKey="count" fill="#06B6D4" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-[#081022] border border-slate-800">
            <h2 className="text-sm font-bold text-white mb-1">
              Resolved vs Open Incidents
            </h2>
            <p className="text-xs text-slate-400 mb-4">Current containment ratio</p>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={charts.resolvedVsUnresolved}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={52}
                    outerRadius={80}
                    paddingAngle={4}
                  >
                    {(charts.resolvedVsUnresolved || []).map((_, idx) => (
                      <Cell
                        key={idx}
                        fill={PIE_COLORS[idx % PIE_COLORS.length]}
                      />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#0F172A',
                      border: '1px solid #334155',
                      borderRadius: '10px',
                      color: '#F8FAFC',
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Recent Incidents Queue */}
        <div className="rounded-2xl bg-[#081022] border border-slate-800 overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-white">
                Recent Security Incidents Queue
              </h2>
              <p className="text-xs text-slate-400">
                Click Investigate to assign, update severity, or add notes
              </p>
            </div>
            <Link
              to="/admin/incidents"
              className="text-xs font-semibold text-cyan-400 hover:text-cyan-300"
            >
              Manage All Incidents →
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-900/60 text-[11px] font-mono uppercase text-slate-400 border-b border-slate-800">
                  <th className="py-3 px-5">ID</th>
                  <th className="py-3 px-5">Title</th>
                  <th className="py-3 px-5">Reporter</th>
                  <th className="py-3 px-5">Severity</th>
                  <th className="py-3 px-5">Status</th>
                  <th className="py-3 px-5">Date</th>
                  <th className="py-3 px-5 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/70 text-sm">
                {recentIncidents.map((inc) => (
                  <tr key={inc._id} className="hover:bg-slate-900/40 transition">
                    <td className="py-3.5 px-5 font-mono text-xs text-cyan-400 font-semibold whitespace-nowrap">
                      {inc.incidentId}
                    </td>
                    <td className="py-3.5 px-5 text-white font-medium max-w-xs truncate">
                      {inc.title}
                    </td>
                    <td className="py-3.5 px-5 text-slate-300 whitespace-nowrap">
                      {inc.reportedBy?.name || 'Unknown'}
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
                        Investigate <ExternalLink className="w-3.5 h-3.5" />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default AdminDashboardPage;
