import { useEffect, useState, useCallback } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  ArrowLeft,
  Calendar,
  Monitor,
  User,
  Paperclip,
  Clock,
  MessageSquare,
  CheckCircle2,
  Save,
} from 'lucide-react';
import DashboardLayout from '../layouts/DashboardLayout';
import { SeverityBadge, StatusBadge } from '../components/Badges';
import {
  SEVERITY_LEVELS,
  INCIDENT_STATUSES,
  formatDate,
  formatDateTime,
} from '../utils/constants';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import toast from 'react-hot-toast';

const IncidentDetailsPage = () => {
  const { id } = useParams();
  const { isAdmin } = useAuth();

  const [incident, setIncident] = useState(null);
  const [logs, setLogs] = useState([]);
  const [investigators, setInvestigators] = useState([]);
  const [loading, setLoading] = useState(true);

  const [adminForm, setAdminForm] = useState({
    status: '',
    severity: '',
    assignedTo: '',
    resolutionRemarks: '',
    investigationNote: '',
  });
  const [saving, setSaving] = useState(false);

  const fetchDetails = useCallback(async () => {
    try {
      const { data } = await api.get(`/incidents/${id}`);
      if (data.success) {
        setIncident(data.incident);
        setLogs(data.logs || []);
        setAdminForm({
          status: data.incident.status,
          severity: data.incident.severity,
          assignedTo: data.incident.assignedTo?._id || '',
          resolutionRemarks: data.incident.resolutionRemarks || '',
          investigationNote: '',
        });
      }
      if (isAdmin) {
        const invRes = await api.get('/users/investigators');
        if (invRes.data.success) {
          setInvestigators(invRes.data.investigators);
        }
      }
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to load incident details');
    } finally {
      setLoading(false);
    }
  }, [id, isAdmin]);

  useEffect(() => {
    fetchDetails();
  }, [fetchDetails]);

  const handleAdminUpdate = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const { data } = await api.put(`/incidents/${id}`, adminForm);
      if (data.success) {
        setIncident(data.incident);
        setLogs(data.logs || []);
        setAdminForm((prev) => ({ ...prev, investigationNote: '' }));
        toast.success('Incident investigation updated');
      }
    } catch (err) {
      toast.error(err.response?.data?.message || 'Update failed');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <DashboardLayout title="Incident Details" subtitle="Loading case file...">
        <div className="p-10 text-center text-slate-400">Loading incident data...</div>
      </DashboardLayout>
    );
  }

  if (!incident) {
    return (
      <DashboardLayout title="Incident Not Found">
        <div className="p-10 text-center space-y-4">
          <p className="text-slate-400">
            Incident could not be found or you do not have permission to view it.
          </p>
          <Link
            to={isAdmin ? '/admin/incidents' : '/my-incidents'}
            className="inline-flex items-center gap-2 text-cyan-400 text-sm font-semibold"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Incidents
          </Link>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout
      title={`Case ${incident.incidentId}`}
      subtitle={incident.title}
    >
      <div className="space-y-6">
        <Link
          to={isAdmin ? '/admin/incidents' : '/my-incidents'}
          className="inline-flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-cyan-400 transition"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Incident List
        </Link>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Left 2 columns: Incident Details + Notes + Audit Logs */}
          <div className="lg:col-span-2 space-y-6">
            <div className="p-6 rounded-2xl bg-[#081022] border border-slate-800 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-800">
                <div className="space-y-1">
                  <span className="text-xs font-mono text-cyan-400 font-semibold">
                    {incident.incidentId} • {incident.category}
                  </span>
                  <h2 className="text-xl font-bold text-white">{incident.title}</h2>
                </div>
                <div className="flex items-center gap-2">
                  <SeverityBadge severity={incident.severity} />
                  <StatusBadge status={incident.status} />
                </div>
              </div>

              <div className="grid sm:grid-cols-3 gap-4 text-xs">
                <div className="p-3 rounded-xl bg-slate-900/70 border border-slate-800">
                  <span className="text-slate-400 flex items-center gap-1.5 mb-1">
                    <Monitor className="w-3.5 h-3.5 text-cyan-400" /> Affected System
                  </span>
                  <p className="text-white font-medium">{incident.affectedSystem}</p>
                </div>
                <div className="p-3 rounded-xl bg-slate-900/70 border border-slate-800">
                  <span className="text-slate-400 flex items-center gap-1.5 mb-1">
                    <Calendar className="w-3.5 h-3.5 text-cyan-400" /> Incident Date
                  </span>
                  <p className="text-white font-medium">
                    {formatDate(incident.incidentDate)}
                  </p>
                </div>
                <div className="p-3 rounded-xl bg-slate-900/70 border border-slate-800">
                  <span className="text-slate-400 flex items-center gap-1.5 mb-1">
                    <User className="w-3.5 h-3.5 text-cyan-400" /> Reported By
                  </span>
                  <p className="text-white font-medium">
                    {incident.reportedBy?.name}
                  </p>
                </div>
              </div>

              <div>
                <h3 className="text-xs font-mono uppercase text-slate-400 mb-2">
                  Incident Description
                </h3>
                <p className="text-sm text-slate-200 leading-relaxed whitespace-pre-wrap bg-slate-900/50 p-4 rounded-xl border border-slate-800/80">
                  {incident.description}
                </p>
              </div>

              {incident.evidence && incident.evidence.length > 0 && (
                <div>
                  <h3 className="text-xs font-mono uppercase text-slate-400 mb-2">
                    Attached Evidence ({incident.evidence.length})
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {incident.evidence.map((file, i) => (
                      <a
                        key={i}
                        href={file.path}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 hover:border-cyan-400 text-xs text-cyan-300 transition"
                      >
                        <Paperclip className="w-3.5 h-3.5" />
                        {file.originalName || file.filename}
                      </a>
                    ))}
                  </div>
                </div>
              )}

              {incident.resolutionRemarks && (
                <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 space-y-1">
                  <span className="text-xs font-mono uppercase text-emerald-400 flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4" /> Resolution Details
                  </span>
                  <p className="text-sm text-slate-200">{incident.resolutionRemarks}</p>
                </div>
              )}
            </div>

            {/* Investigation Notes */}
            <div className="p-6 rounded-2xl bg-[#081022] border border-slate-800 space-y-4">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-cyan-400" />
                Investigation Updates
              </h3>

              {incident.investigationNotes?.length === 0 ? (
                <p className="text-xs text-slate-400">
                  No investigator notes have been recorded yet.
                </p>
              ) : (
                <div className="space-y-3">
                  {incident.investigationNotes.map((n, idx) => (
                    <div
                      key={idx}
                      className="p-4 rounded-xl bg-slate-900/70 border border-slate-800 space-y-1"
                    >
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-semibold text-cyan-300">
                          {n.addedByName || n.addedBy?.name || 'SOC Investigator'}
                        </span>
                        <span className="text-slate-500">
                          {formatDateTime(n.createdAt)}
                        </span>
                      </div>
                      <p className="text-sm text-slate-200">{n.note}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Audit History */}
            <div className="p-6 rounded-2xl bg-[#081022] border border-slate-800 space-y-4">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <Clock className="w-4 h-4 text-cyan-400" />
                Investigation Audit Log
              </h3>
              <div className="space-y-3">
                {logs.map((log) => (
                  <div
                    key={log._id}
                    className="flex items-start gap-3 text-xs border-l-2 border-cyan-500/40 pl-3 py-1"
                  >
                    <div className="flex-1">
                      <p className="text-white font-semibold">
                        {log.action}
                        {log.previousValue && log.newValue
                          ? `: ${log.previousValue} → ${log.newValue}`
                          : log.newValue
                          ? `: ${log.newValue}`
                          : ''}
                      </p>
                      {log.remarks && (
                        <p className="text-slate-400 mt-0.5">{log.remarks}</p>
                      )}
                      <p className="text-slate-500 mt-0.5">
                        By {log.performedBy?.name || 'System'} •{' '}
                        {formatDateTime(log.timestamp)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Metadata & Admin Investigation Controls */}
          <div className="space-y-6">
            <div className="p-5 rounded-2xl bg-[#081022] border border-slate-800 space-y-3 text-xs">
              <h3 className="text-sm font-bold text-white">Case Metadata</h3>
              <div className="flex justify-between py-2 border-b border-slate-800/70">
                <span className="text-slate-400">Assigned Investigator</span>
                <span className="text-white font-medium">
                  {incident.assignedTo?.name || 'Unassigned'}
                </span>
              </div>
              <div className="flex justify-between py-2 border-b border-slate-800/70">
                <span className="text-slate-400">Reported On</span>
                <span className="text-white">{formatDateTime(incident.createdAt)}</span>
              </div>
              <div className="flex justify-between py-2">
                <span className="text-slate-400">Last Updated</span>
                <span className="text-white">{formatDateTime(incident.updatedAt)}</span>
              </div>
            </div>

            {isAdmin && (
              <form
                onSubmit={handleAdminUpdate}
                className="p-5 rounded-2xl bg-[#081022] border border-cyan-500/30 space-y-4"
              >
                <h3 className="text-sm font-bold text-cyan-300 uppercase font-mono">
                  SOC Investigation Controls
                </h3>

                <div>
                  <label className="block text-xs text-slate-300 mb-1">
                    Update Status
                  </label>
                  <select
                    value={adminForm.status}
                    onChange={(e) =>
                      setAdminForm({ ...adminForm, status: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-sm text-white"
                  >
                    {INCIDENT_STATUSES.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs text-slate-300 mb-1">
                    Update Severity
                  </label>
                  <select
                    value={adminForm.severity}
                    onChange={(e) =>
                      setAdminForm({ ...adminForm, severity: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-sm text-white"
                  >
                    {SEVERITY_LEVELS.map((sev) => (
                      <option key={sev} value={sev}>
                        {sev}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs text-slate-300 mb-1">
                    Assign Investigator
                  </label>
                  <select
                    value={adminForm.assignedTo}
                    onChange={(e) =>
                      setAdminForm({ ...adminForm, assignedTo: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-sm text-white"
                  >
                    <option value="">Unassigned</option>
                    {investigators.map((inv) => (
                      <option key={inv._id} value={inv._id}>
                        {inv.name} ({inv.department})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs text-slate-300 mb-1">
                    Add Investigation Note
                  </label>
                  <textarea
                    rows={3}
                    value={adminForm.investigationNote}
                    onChange={(e) =>
                      setAdminForm({
                        ...adminForm,
                        investigationNote: e.target.value,
                      })
                    }
                    placeholder="Record forensic findings..."
                    className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-sm text-white"
                  />
                </div>

                <div>
                  <label className="block text-xs text-slate-300 mb-1">
                    Resolution Remarks
                  </label>
                  <textarea
                    rows={3}
                    value={adminForm.resolutionRemarks}
                    onChange={(e) =>
                      setAdminForm({
                        ...adminForm,
                        resolutionRemarks: e.target.value,
                      })
                    }
                    placeholder="Document containment & remediation..."
                    className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-sm text-white"
                  />
                </div>

                <button
                  type="submit"
                  disabled={saving}
                  className="w-full py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white text-sm font-semibold flex items-center justify-center gap-2 transition disabled:opacity-60"
                >
                  <Save className="w-4 h-4" />
                  {saving ? 'Saving Changes...' : 'Save Investigation Update'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default IncidentDetailsPage;
