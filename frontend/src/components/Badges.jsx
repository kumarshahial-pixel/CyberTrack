const severityStyles = {
  Low: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
  Medium: 'bg-amber-500/15 text-amber-400 border-amber-500/30',
  High: 'bg-orange-500/15 text-orange-400 border-orange-500/30',
  Critical: 'bg-rose-500/15 text-rose-400 border-rose-500/40 animate-pulse',
};

const statusStyles = {
  Submitted: 'bg-slate-500/15 text-slate-300 border-slate-500/30',
  'Under Review': 'bg-blue-500/15 text-blue-400 border-blue-500/30',
  Investigating: 'bg-cyan-500/15 text-cyan-400 border-cyan-500/30',
  Escalated: 'bg-purple-500/15 text-purple-400 border-purple-500/30',
  Resolved: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
  Closed: 'bg-zinc-500/15 text-zinc-400 border-zinc-500/30',
};

export const SeverityBadge = ({ severity }) => (
  <span
    className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold border ${
      severityStyles[severity] || severityStyles.Medium
    }`}
  >
    <span className="w-1.5 h-1.5 rounded-full bg-current" />
    {severity}
  </span>
);

export const StatusBadge = ({ status }) => (
  <span
    className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${
      statusStyles[status] || statusStyles.Submitted
    }`}
  >
    {status}
  </span>
);
