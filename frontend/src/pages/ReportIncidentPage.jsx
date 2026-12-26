import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ShieldAlert,
  Upload,
  FileCheck,
  X,
  Send,
  AlertTriangle,
} from 'lucide-react';
import DashboardLayout from '../layouts/DashboardLayout';
import { INCIDENT_CATEGORIES, SEVERITY_LEVELS } from '../utils/constants';
import api from '../services/api';
import toast from 'react-hot-toast';

const ReportIncidentPage = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    title: '',
    category: 'Phishing Attack',
    description: '',
    incidentDate: new Date().toISOString().split('T')[0],
    affectedSystem: '',
    severity: 'Medium',
  });
  const [files, setFiles] = useState([]);
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    const selected = Array.from(e.target.files || []);
    if (selected.length + files.length > 5) {
      toast.error('Maximum 5 evidence files allowed per report');
      return;
    }
    setFiles((prev) => [...prev, ...selected]);
  };

  const removeFile = (index) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title.trim() || !form.description.trim() || !form.affectedSystem.trim()) {
      toast.error('Please fill in all required fields');
      return;
    }

    setSubmitting(true);
    try {
      const formData = new FormData();
      Object.entries(form).forEach(([key, val]) => formData.append(key, val));
      files.forEach((file) => formData.append('evidence', file));

      const { data } = await api.post('/incidents', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      if (data.success) {
        toast.success(`Incident ${data.incident.incidentId} reported successfully!`);
        navigate(`/incidents/${data.incident._id}`);
      }
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to submit incident report');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <DashboardLayout
      title="Report Cybersecurity Incident"
      subtitle="Submit threat details and forensic evidence for immediate SOC triage"
    >
      <div className="max-w-3xl mx-auto">
        <form
          onSubmit={handleSubmit}
          className="rounded-2xl bg-[#081022] border border-slate-800 p-6 sm:p-8 space-y-6"
        >
          <div className="flex items-center gap-3 pb-4 border-b border-slate-800">
            <div className="p-2.5 rounded-xl bg-cyan-500/15 border border-cyan-500/30 text-cyan-400">
              <ShieldAlert className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white">Incident Intake Form</h2>
              <p className="text-xs text-slate-400">
                A unique tracking ID (CYB-YYYY-XXXX) will be generated upon submission.
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1.5">
                Incident Title *
              </label>
              <input
                type="text"
                name="title"
                value={form.title}
                onChange={handleChange}
                placeholder="e.g., Suspicious Phishing Email Targeting Finance Inbox"
                className="w-full px-4 py-2.5 rounded-xl bg-slate-900/90 border border-slate-700 focus:border-cyan-500 focus:outline-none text-sm text-white"
                required
              />
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1.5">
                  Incident Category *
                </label>
                <select
                  name="category"
                  value={form.category}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-900/90 border border-slate-700 focus:border-cyan-500 focus:outline-none text-sm text-white"
                >
                  {INCIDENT_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1.5">
                  Severity Level *
                </label>
                <select
                  name="severity"
                  value={form.severity}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-900/90 border border-slate-700 focus:border-cyan-500 focus:outline-none text-sm text-white"
                >
                  {SEVERITY_LEVELS.map((sev) => (
                    <option key={sev} value={sev}>
                      {sev}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1.5">
                  Incident Date *
                </label>
                <input
                  type="date"
                  name="incidentDate"
                  value={form.incidentDate}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-900/90 border border-slate-700 focus:border-cyan-500 focus:outline-none text-sm text-white"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1.5">
                  Affected System or Device *
                </label>
                <input
                  type="text"
                  name="affectedSystem"
                  value={form.affectedSystem}
                  onChange={handleChange}
                  placeholder="e.g., Workstation-14 / AWS Prod DB / Exchange"
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-900/90 border border-slate-700 focus:border-cyan-500 focus:outline-none text-sm text-white"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1.5">
                Detailed Description *
              </label>
              <textarea
                name="description"
                rows={4}
                value={form.description}
                onChange={handleChange}
                placeholder="Describe what happened, indicators of compromise, IP addresses, or error messages observed..."
                className="w-full px-4 py-2.5 rounded-xl bg-slate-900/90 border border-slate-700 focus:border-cyan-500 focus:outline-none text-sm text-white"
                required
              />
            </div>

            {/* Evidence Attachment */}
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1.5">
                Evidence Attachment (Screenshots, Logs, PDFs, ZIP — Max 5MB each)
              </label>
              <label className="flex flex-col items-center justify-center p-6 rounded-xl border-2 border-dashed border-slate-700 hover:border-cyan-500/60 bg-slate-900/50 cursor-pointer transition">
                <Upload className="w-6 h-6 text-cyan-400 mb-2" />
                <span className="text-sm text-slate-300 font-medium">
                  Click to attach evidence files
                </span>
                <span className="text-xs text-slate-500 mt-1">
                  PNG, JPG, PDF, TXT, LOG, CSV, JSON, ZIP (up to 5 files)
                </span>
                <input
                  type="file"
                  multiple
                  onChange={handleFileChange}
                  className="hidden"
                  accept=".jpg,.jpeg,.png,.gif,.webp,.pdf,.txt,.log,.csv,.json,.zip"
                />
              </label>

              {files.length > 0 && (
                <div className="mt-3 space-y-2">
                  {files.map((file, idx) => (
                    <div
                      key={`${file.name}-${idx}`}
                      className="flex items-center justify-between px-3.5 py-2 rounded-lg bg-slate-900 border border-slate-800 text-xs"
                    >
                      <div className="flex items-center gap-2 text-slate-200 truncate">
                        <FileCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                        <span className="truncate">{file.name}</span>
                        <span className="text-slate-500">
                          ({(file.size / 1024).toFixed(1)} KB)
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFile(idx)}
                        className="text-slate-400 hover:text-rose-400"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {form.severity === 'Critical' && (
            <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 flex items-center gap-3 text-xs text-rose-300">
              <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0" />
              <span>
                Critical severity alerts are flagged for immediate SOC escalation.
              </span>
            </div>
          )}

          <div className="pt-2 flex justify-end">
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white shadow-lg shadow-cyan-500/20 transition disabled:opacity-60"
            >
              <Send className="w-4 h-4" />
              {submitting ? 'Submitting Report...' : 'Submit Incident Report'}
            </button>
          </div>
        </form>
      </div>
    </DashboardLayout>
  );
};

export default ReportIncidentPage;
