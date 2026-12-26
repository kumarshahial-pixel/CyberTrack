import { useEffect, useState } from 'react';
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
  AreaChart,
  Area,
  Legend,
} from 'recharts';
import DashboardLayout from '../layouts/DashboardLayout';
import api from '../services/api';
import toast from 'react-hot-toast';

const SEVERITY_COLORS = {
  Low: '#10B981',
  Medium: '#F59E0B',
  High: '#F97316',
  Critical: '#F43F5E',
};

const RESOLUTION_COLORS = ['#10B981', '#06B6D4'];

const IncidentAnalyticsPage = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const res = await api.get('/analytics');
        if (res.data.success) {
          setData(res.data);
        }
      } catch (err) {
        toast.error(err.response?.data?.message || 'Failed to load analytics');
      } finally {
        setLoading(false);
      }
    };
    fetchAnalytics();
  }, []);

  if (loading) {
    return (
      <DashboardLayout
        title="Incident Analytics"
        subtitle="Aggregating real-time MongoDB telemetry..."
      >
        <div className="p-12 text-center text-slate-400">
          Loading interactive charts...
        </div>
      </DashboardLayout>
    );
  }

  const charts = data?.charts || {
    bySeverity: [],
    byCategory: [],
    byStatus: [],
    monthlyReports: [],
    resolvedVsUnresolved: [],
  };

  return (
    <DashboardLayout
      title="Incident Analytics & Telemetry"
      subtitle="Interactive Recharts visualizations powered by live MongoDB aggregations"
    >
      <div className="space-y-6">
        {/* Row 1: Monthly Trend & Resolved vs Unresolved */}
        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 p-6 rounded-2xl bg-[#081022] border border-slate-800">
            <h2 className="text-sm font-bold text-white">Monthly Incident Reports</h2>
            <p className="text-xs text-slate-400 mb-4">
              Total reported vs resolved incidents over time
            </p>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={charts.monthlyReports}>
                  <defs>
                    <linearGradient id="colorTotal" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#06B6D4" stopOpacity={0.4} />
                      <stop offset="95%" stopColor="#06B6D4" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="colorResolved" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10B981" stopOpacity={0.4} />
                      <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" />
                  <XAxis dataKey="month" stroke="#94A3B8" fontSize={12} />
                  <YAxis stroke="#94A3B8" fontSize={12} allowDecimals={false} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#0F172A',
                      border: '1px solid #334155',
                      borderRadius: '10px',
                      color: '#F8FAFC',
                    }}
                  />
                  <Legend />
                  <Area
                    type="monotone"
                    dataKey="total"
                    name="Total Reported"
                    stroke="#06B6D4"
                    fillOpacity={1}
                    fill="url(#colorTotal)"
                  />
                  <Area
                    type="monotone"
                    dataKey="resolved"
                    name="Resolved"
                    stroke="#10B981"
                    fillOpacity={1}
                    fill="url(#colorResolved)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-[#081022] border border-slate-800">
            <h2 className="text-sm font-bold text-white">
              Resolved vs Unresolved Incidents
            </h2>
            <p className="text-xs text-slate-400 mb-4">Overall closure performance</p>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={charts.resolvedVsUnresolved}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={55}
                    outerRadius={88}
                    paddingAngle={4}
                    label
                  >
                    {charts.resolvedVsUnresolved.map((_, idx) => (
                      <Cell
                        key={idx}
                        fill={RESOLUTION_COLORS[idx % RESOLUTION_COLORS.length]}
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
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Row 2: By Severity & By Status */}
        <div className="grid lg:grid-cols-2 gap-6">
          <div className="p-6 rounded-2xl bg-[#081022] border border-slate-800">
            <h2 className="text-sm font-bold text-white">Incidents by Severity</h2>
            <p className="text-xs text-slate-400 mb-4">
              Distribution across Low, Medium, High, and Critical
            </p>
            <div className="h-72">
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
                  <Bar dataKey="count" name="Incidents" radius={[6, 6, 0, 0]}>
                    {charts.bySeverity.map((entry, idx) => (
                      <Cell
                        key={idx}
                        fill={SEVERITY_COLORS[entry.name] || '#06B6D4'}
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-[#081022] border border-slate-800">
            <h2 className="text-sm font-bold text-white">
              Incident Status Distribution
            </h2>
            <p className="text-xs text-slate-400 mb-4">
              Active workflow stages from Submitted to Closed
            </p>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={charts.byStatus}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" />
                  <XAxis dataKey="name" stroke="#94A3B8" fontSize={11} />
                  <YAxis stroke="#94A3B8" fontSize={12} allowDecimals={false} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#0F172A',
                      border: '1px solid #334155',
                      borderRadius: '10px',
                      color: '#F8FAFC',
                    }}
                  />
                  <Bar dataKey="count" name="Count" fill="#3B82F6" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Row 3: Incidents by Category */}
        <div className="p-6 rounded-2xl bg-[#081022] border border-slate-800">
          <h2 className="text-sm font-bold text-white">Incidents by Category</h2>
          <p className="text-xs text-slate-400 mb-4">
            Attack vector breakdown across all reported threats
          </p>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={charts.byCategory} layout="vertical" margin={{ left: 30 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" />
                <XAxis type="number" stroke="#94A3B8" fontSize={12} allowDecimals={false} />
                <YAxis
                  dataKey="name"
                  type="category"
                  stroke="#94A3B8"
                  fontSize={12}
                  width={140}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0F172A',
                    border: '1px solid #334155',
                    borderRadius: '10px',
                    color: '#F8FAFC',
                  }}
                />
                <Bar dataKey="count" name="Incidents" fill="#06B6D4" radius={[0, 6, 6, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default IncidentAnalyticsPage;
