const dotenv = require('dotenv');
const path = require('path');
const connectDB = require('../config/db');
const User = require('../models/User');
const Incident = require('../models/Incident');
const InvestigationLog = require('../models/InvestigationLog');

dotenv.config({ path: path.join(__dirname, '..', '.env') });

const seedData = async () => {
  try {
    await connectDB();

    await InvestigationLog.deleteMany({});
    await Incident.deleteMany({});
    await User.deleteMany({});

    const admin1 = await User.create({
      name: 'Shahil Kumar',
      email: 'admin@cybertrack.io',
      password: 'Password@123',
      role: 'admin',
      department: 'SOC Lead & Incident Response',
      phone: '7482933897',
    });

    const admin2 = await User.create({
      name: 'Aarav Mehta',
      email: 'investigator@cybertrack.io',
      password: 'Password@123',
      role: 'admin',
      department: 'Threat Intelligence',
      phone: '+91-9811223344',
    });

    const user1 = await User.create({
      name: 'Priya Sharma',
      email: 'priya@cybertrack.io',
      password: 'Password@123',
      role: 'user',
      department: 'Finance & Accounting',
      phone: '+91-9876543210',
    });

    const user2 = await User.create({
      name: 'Rohan Verma',
      email: 'rohan@cybertrack.io',
      password: 'Password@123',
      role: 'user',
      department: 'Cloud Infrastructure',
      phone: '+91-9123456789',
    });

    const now = new Date();
    const monthsAgo = (m) => {
      const d = new Date(now);
      d.setMonth(d.getMonth() - m);
      return d;
    };

    const sampleIncidents = [
      {
        incidentId: 'CYB-2026-0001',
        title: 'Targeted Spear-Phishing Campaign Against Finance Team',
        category: 'Phishing Attack',
        description:
          'Multiple finance employees received spoofed emails impersonating the CFO requesting urgent wire transfer approval via an external lookalike domain.',
        incidentDate: monthsAgo(3),
        affectedSystem: 'Corporate Email Gateway (Exchange Online)',
        severity: 'High',
        status: 'Resolved',
        reportedBy: user1._id,
        assignedTo: admin1._id,
        resolutionRemarks:
          'Blocked sender domain at gateway, purged 14 emails from mailboxes, and enforced FIDO2 MFA reset for targeted accounts.',
        investigationNotes: [
          {
            note: 'SPF/DKIM checks failed on the spoofed domain. Headers traced to an unverified VPS.',
            addedBy: admin1._id,
            addedByName: admin1.name,
            createdAt: monthsAgo(3),
          },
        ],
        createdAt: monthsAgo(3),
        updatedAt: monthsAgo(3),
      },
      {
        incidentId: 'CYB-2026-0002',
        title: 'Suspicious PowerShell Execution on Build Server',
        category: 'Malware Attack',
        description:
          'EDR flagged encoded PowerShell script attempting outbound C2 beacon connection from CI/CD runner node-04.',
        incidentDate: monthsAgo(2),
        affectedSystem: 'CI/CD Runner Node-04 (Ubuntu/WinRM)',
        severity: 'Critical',
        status: 'Closed',
        reportedBy: user2._id,
        assignedTo: admin2._id,
        resolutionRemarks:
          'Host isolated from VLAN, malicious binary quarantined, credentials rotated, and node re-imaged from golden AMI.',
        investigationNotes: [
          {
            note: 'Captured memory dump and identified obfuscated Cobalt Strike stager.',
            addedBy: admin2._id,
            addedByName: admin2.name,
            createdAt: monthsAgo(2),
          },
        ],
        createdAt: monthsAgo(2),
        updatedAt: monthsAgo(2),
      },
      {
        incidentId: 'CYB-2026-0003',
        title: 'Brute-Force SSH Attempts on Staging Bastion',
        category: 'Unauthorized Access',
        description:
          'Over 12,000 failed SSH login attempts detected within 20 minutes from distributed IP ranges targeting root and deploy users.',
        incidentDate: monthsAgo(2),
        affectedSystem: 'Staging Bastion Host (bastion-01.internal)',
        severity: 'Medium',
        status: 'Resolved',
        reportedBy: user2._id,
        assignedTo: admin1._id,
        resolutionRemarks:
          'Disabled password auth, enforced key-only SSH + Fail2Ban rules, and restricted port 22 to corporate VPN CIDR.',
        createdAt: monthsAgo(2),
        updatedAt: monthsAgo(2),
      },
      {
        incidentId: 'CYB-2026-0004',
        title: 'Ransomware Encryption Alert on Shared File Share',
        category: 'Ransomware',
        description:
          'Rapid file renaming with .locked extension observed on departmental SMB share. Automated backup snapshot triggered.',
        incidentDate: monthsAgo(1),
        affectedSystem: 'NAS-SMB-02 Departmental Storage',
        severity: 'Critical',
        status: 'Investigating',
        reportedBy: user1._id,
        assignedTo: admin1._id,
        investigationNotes: [
          {
            note: 'SMB share disconnected immediately. Tracing patient-zero workstation via SMB audit logs.',
            addedBy: admin1._id,
            addedByName: admin1.name,
            createdAt: monthsAgo(1),
          },
        ],
        createdAt: monthsAgo(1),
        updatedAt: monthsAgo(1),
      },
      {
        incidentId: 'CYB-2026-0005',
        title: 'Volumetric SYN Flood Targeting Public API Gateway',
        category: 'DDoS Attack',
        description:
          'Abnormal spike of 450k req/sec hitting /api/v1/auth endpoints causing elevated 504 latency for legitimate users.',
        incidentDate: monthsAgo(1),
        affectedSystem: 'Edge Load Balancer & WAF',
        severity: 'High',
        status: 'Escalated',
        reportedBy: user2._id,
        assignedTo: admin2._id,
        investigationNotes: [
          {
            note: 'Activated upstream WAF rate-limiting and BGP scrubbing profile.',
            addedBy: admin2._id,
            addedByName: admin2.name,
            createdAt: monthsAgo(1),
          },
        ],
        createdAt: monthsAgo(1),
        updatedAt: monthsAgo(1),
      },
      {
        incidentId: 'CYB-2026-0006',
        title: 'Leaked Developer API Key Found in Public Commit',
        category: 'Data Breach',
        description:
          'Automated secret scanner alerted that a staging S3 read-only key was committed to a public fork.',
        incidentDate: new Date(now.getTime() - 5 * 24 * 60 * 60 * 1000),
        affectedSystem: 'AWS S3 Staging Bucket & Git Repository',
        severity: 'High',
        status: 'Under Review',
        reportedBy: user1._id,
        assignedTo: admin1._id,
        createdAt: new Date(now.getTime() - 5 * 24 * 60 * 60 * 1000),
        updatedAt: new Date(now.getTime() - 5 * 24 * 60 * 60 * 1000),
      },
      {
        incidentId: 'CYB-2026-0007',
        title: 'Employee Credential Reuse Detected on Dark Web Feed',
        category: 'Password Compromise',
        description:
          'Threat intelligence feed flagged corporate email hash appearing in third-party breach dump.',
        incidentDate: new Date(now.getTime() - 2 * 24 * 60 * 60 * 1000),
        affectedSystem: 'SSO Identity Provider (Okta)',
        severity: 'Medium',
        status: 'Submitted',
        reportedBy: user1._id,
        createdAt: new Date(now.getTime() - 2 * 24 * 60 * 60 * 1000),
        updatedAt: new Date(now.getTime() - 2 * 24 * 60 * 60 * 1000),
      },
      {
        incidentId: 'CYB-2026-0008',
        title: 'Vishing Call Impersonating IT Helpdesk for MFA Token',
        category: 'Social Engineering',
        description:
          'Caller claimed to be from IT Support asking for a 6-digit push verification code to "update VPN certificates".',
        incidentDate: new Date(now.getTime() - 1 * 24 * 60 * 60 * 1000),
        affectedSystem: 'Corporate VPN & MFA',
        severity: 'Low',
        status: 'Submitted',
        reportedBy: user1._id,
        createdAt: new Date(now.getTime() - 1 * 24 * 60 * 60 * 1000),
        updatedAt: new Date(now.getTime() - 1 * 24 * 60 * 60 * 1000),
      },
    ];

    const createdIncidents = await Incident.insertMany(sampleIncidents);

    const logs = createdIncidents.map((inc) => ({
      incidentId: inc._id,
      action: 'Incident Reported',
      previousValue: '',
      newValue: inc.status,
      remarks: `Initial report logged (${inc.incidentId})`,
      performedBy: inc.reportedBy,
      timestamp: inc.createdAt,
    }));

    await InvestigationLog.insertMany(logs);

    console.log('Database seeded successfully with CyberTrack test data!');
    console.log('Admin Login: admin@cybertrack.io / Password@123');
    console.log('User Login:  priya@cybertrack.io / Password@123');
    process.exit(0);
  } catch (error) {
    console.error('Seed Error:', error);
    process.exit(1);
  }
};

seedData();
