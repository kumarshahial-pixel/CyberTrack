export const INCIDENT_CATEGORIES = [
  'Phishing Attack',
  'Malware Attack',
  'Ransomware',
  'Data Breach',
  'Unauthorized Access',
  'Password Compromise',
  'DDoS Attack',
  'Social Engineering',
  'Other',
];

export const SEVERITY_LEVELS = ['Low', 'Medium', 'High', 'Critical'];

export const INCIDENT_STATUSES = [
  'Submitted',
  'Under Review',
  'Investigating',
  'Escalated',
  'Resolved',
  'Closed',
];

export const formatDate = (dateStr) => {
  if (!dateStr) return '—';
  return new Date(dateStr).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
};

export const formatDateTime = (dateStr) => {
  if (!dateStr) return '—';
  return new Date(dateStr).toLocaleString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};
