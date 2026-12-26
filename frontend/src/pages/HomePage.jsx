import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ShieldCheck,
  ShieldAlert,
  Activity,
  Lock,
  Search,
  BarChart3,
  Clock,
  CheckCircle2,
  ChevronDown,
  Github,
  Mail,
  Phone,
  ArrowRight,
  Cpu,
  FileWarning,
  Users,
  Zap,
  Server,
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const faqs = [
  {
    q: 'How quickly can I report a cybersecurity incident on CyberTrack?',
    a: 'You can submit a complete incident report in under 60 seconds. CyberTrack automatically generates a unique tracking ID (e.g., CYB-2026-0001) and routes it immediately to the SOC investigation queue.',
  },
  {
    q: 'Who can view my reported incidents and uploaded evidence?',
    a: 'CyberTrack enforces strict Role-Based Access Control (RBAC). Reporters can only access their own incidents, while authorized Security Administrators review evidence and update investigation logs.',
  },
  {
    q: 'What types of evidence files are supported?',
    a: 'You can attach screenshots (PNG, JPG, WEBP), PDFs, system logs (.log, .txt), CSV/JSON exports, and compressed archives (.zip) up to 5MB per file.',
  },
  {
    q: 'How are incident severity and status tracked?',
    a: 'Incidents progress through Submitted, Under Review, Investigating, Escalated, Resolved, and Closed stages. Every status, severity, or assignment change is recorded in an immutable Investigation Log.',
  },
];

const HomePage = () => {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <div className="min-h-screen bg-[#050A15] text-slate-100 flex flex-col">
      <Navbar />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden cyber-grid border-b border-slate-800/80">
          <div className="absolute -top-40 -left-40 w-96 h-96 bg-cyan-500/15 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-blue-600/15 rounded-full blur-3xl pointer-events-none" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28 grid lg:grid-cols-2 gap-12 items-center relative z-10">
            <div className="space-y-7">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-mono">
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
                NEXT-GEN SECURITY OPERATIONS PLATFORM
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.1]">
                Secure Your Digital World with{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
                  CyberTrack
                </span>
              </h1>

              <p className="text-base sm:text-lg text-slate-300 max-w-xl leading-relaxed">
                A unified Security Incident Management System empowering teams to report
                cyber threats, preserve forensic evidence, track investigation workflows,
                and monitor real-time SOC analytics from a single command center.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  to="/register"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white shadow-xl shadow-cyan-500/25 transition"
                >
                  Get Started
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/report-incident"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold bg-slate-900/90 hover:bg-slate-800 text-cyan-300 border border-cyan-500/40 transition"
                >
                  <ShieldAlert className="w-4 h-4" />
                  Report an Incident
                </Link>
              </div>

              <div className="flex flex-wrap items-center gap-6 pt-3 text-xs text-slate-400 font-mono">
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  Unique Tracking IDs
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  Role-Based Access
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  Live Recharts Analytics
                </span>
              </div>
            </div>

            {/* Cybersecurity Visual Illustration */}
            <div className="relative">
              <div className="rounded-2xl bg-[#081022]/90 border border-slate-800 shadow-2xl shadow-cyan-500/10 p-6 space-y-5 backdrop-blur-xl">
                <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                  <div className="flex items-center gap-2.5">
                    <div className="w-3 h-3 rounded-full bg-rose-500" />
                    <div className="w-3 h-3 rounded-full bg-amber-400" />
                    <div className="w-3 h-3 rounded-full bg-emerald-400" />
                    <span className="ml-2 text-xs font-mono text-slate-400">
                      cybertrack-soc-monitor.exe
                    </span>
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                    SHIELD ACTIVE
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800">
                    <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
                      <span>Threat Triage</span>
                      <Activity className="w-4 h-4 text-cyan-400" />
                    </div>
                    <p className="text-2xl font-bold text-white">99.8%</p>
                    <p className="text-[11px] text-emerald-400 font-mono mt-1">
                      SLA Compliance
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800">
                    <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
                      <span>Response Time</span>
                      <Zap className="w-4 h-4 text-amber-400" />
                    </div>
                    <p className="text-2xl font-bold text-white">&lt; 12m</p>
                    <p className="text-[11px] text-cyan-400 font-mono mt-1">
                      Mean Time to Ack
                    </p>
                  </div>
                </div>

                <div className="space-y-2.5">
                  <div className="p-3 rounded-xl bg-slate-900/70 border border-slate-800/80 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <FileWarning className="w-4 h-4 text-rose-400" />
                      <div>
                        <p className="text-xs font-semibold text-white">
                          CYB-2026-0004 • Ransomware Alert
                        </p>
                        <p className="text-[11px] text-slate-400">
                          NAS-SMB-02 • Investigating
                        </p>
                      </div>
                    </div>
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-rose-500/20 text-rose-400 border border-rose-500/30">
                      CRITICAL
                    </span>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-900/70 border border-slate-800/80 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <ShieldCheck className="w-4 h-4 text-emerald-400" />
                      <div>
                        <p className="text-xs font-semibold text-white">
                          CYB-2026-0001 • Spear-Phishing
                        </p>
                        <p className="text-[11px] text-slate-400">
                          Exchange Gateway • Resolved
                        </p>
                      </div>
                    </div>
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                      RESOLVED
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Platform Statistics */}
        <section className="py-12 bg-[#070D1C] border-b border-slate-800/70">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
            {[
              { label: 'Incident Categories', value: '9+', sub: 'Phishing to Ransomware' },
              { label: 'Workflow Stages', value: '6', sub: 'Submitted to Closed' },
              { label: 'Audit Traceability', value: '100%', sub: 'Immutable Logs' },
              { label: 'Access Control', value: 'RBAC', sub: 'JWT + Bcrypt Secured' },
            ].map((stat) => (
              <div
                key={stat.label}
                className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800/80"
              >
                <p className="text-3xl font-extrabold text-cyan-400">{stat.value}</p>
                <p className="text-sm font-semibold text-white mt-1">{stat.label}</p>
                <p className="text-xs text-slate-400 mt-0.5">{stat.sub}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Key Features */}
        <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
            <span className="text-xs font-mono uppercase tracking-widest text-cyan-400">
              Platform Capabilities
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white">
              Built for Modern Security Operations
            </h2>
            <p className="text-slate-400 text-sm sm:text-base">
              Everything reporters and security investigators need to contain threats
              before they escalate.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: ShieldAlert,
                title: 'Structured Incident Reporting',
                desc: 'Capture attack vectors, affected systems, severity levels, and attach forensic evidence securely.',
              },
              {
                icon: Search,
                title: 'Real-Time Status Tracking',
                desc: 'Every report receives a unique CYB-YYYY-XXXX ID with live timeline updates and investigator notes.',
              },
              {
                icon: Users,
                title: 'Role-Based SOC Command',
                desc: 'Dedicated Reporter and Admin Investigator dashboards with strict backend authorization.',
              },
              {
                icon: BarChart3,
                title: 'Live MongoDB Analytics',
                desc: 'Interactive Recharts visualizations for severity, category, monthly trends, and resolution rates.',
              },
              {
                icon: Clock,
                title: 'Complete Investigation Audit Log',
                desc: 'Every status change, severity escalation, and assignment is automatically timestamped and logged.',
              },
              {
                icon: Lock,
                title: 'Hardened API Security',
                desc: 'Protected with Helmet headers, Express Rate Limiting, JWT tokens, bcrypt hashing, and Multer filters.',
              },
            ].map((feat) => {
              const Icon = feat.icon;
              return (
                <div
                  key={feat.title}
                  className="p-6 rounded-2xl bg-[#081022] border border-slate-800 hover:border-cyan-500/40 transition group"
                >
                  <div className="w-11 h-11 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 mb-4 group-hover:scale-105 transition">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">{feat.title}</h3>
                  <p className="text-sm text-slate-400 leading-relaxed">{feat.desc}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* How It Works */}
        <section className="py-20 bg-[#070D1C] border-y border-slate-800/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
              <span className="text-xs font-mono uppercase tracking-widest text-cyan-400">
                Incident Lifecycle
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-white">
                How CyberTrack Works
              </h2>
            </div>

            <div className="grid md:grid-cols-4 gap-6">
              {[
                {
                  step: '01',
                  title: 'Report & Attach',
                  desc: 'User submits incident details, selects severity, and uploads logs or screenshots.',
                },
                {
                  step: '02',
                  title: 'Triage & Assign',
                  desc: 'SOC Admin reviews the queue, adjusts severity, and assigns an investigator.',
                },
                {
                  step: '03',
                  title: 'Investigate & Log',
                  desc: 'Investigators record findings, escalate critical threats, and update status.',
                },
                {
                  step: '04',
                  title: 'Resolve & Analyze',
                  desc: 'Resolution remarks are documented and reflected in real-time SOC analytics.',
                },
              ].map((item) => (
                <div
                  key={item.step}
                  className="p-6 rounded-2xl bg-slate-900/70 border border-slate-800 relative"
                >
                  <span className="text-3xl font-extrabold font-mono text-cyan-500/30">
                    {item.step}
                  </span>
                  <h3 className="text-lg font-semibold text-white mt-3 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-400 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Benefits & Security/Privacy */}
        <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-10">
          <div className="p-8 rounded-2xl bg-[#081022] border border-slate-800 space-y-5">
            <div className="inline-flex items-center gap-2 text-cyan-400 text-xs font-mono uppercase">
              <Cpu className="w-4 h-4" /> Incident Management Benefits
            </div>
            <h3 className="text-2xl font-bold text-white">
              Faster Containment, Zero Blind Spots
            </h3>
            <ul className="space-y-3 text-sm text-slate-300">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-cyan-400 mt-0.5 shrink-0" />
                Eliminate scattered email threads with centralized incident IDs.
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-cyan-400 mt-0.5 shrink-0" />
                Prioritize Critical and High threats with instant severity filtering.
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-cyan-400 mt-0.5 shrink-0" />
                Maintain compliance-ready investigation timelines for every case.
              </li>
            </ul>
          </div>

          <div className="p-8 rounded-2xl bg-[#081022] border border-slate-800 space-y-5">
            <div className="inline-flex items-center gap-2 text-emerald-400 text-xs font-mono uppercase">
              <Server className="w-4 h-4" /> Security & Privacy Architecture
            </div>
            <h3 className="text-2xl font-bold text-white">
              Zero-Trust API & Data Isolation
            </h3>
            <ul className="space-y-3 text-sm text-slate-300">
              <li className="flex items-start gap-2.5">
                <Lock className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                Bcrypt password hashing and stateless JWT bearer authentication.
              </li>
              <li className="flex items-start gap-2.5">
                <Lock className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                Strict ownership checks so reporters only view their own incidents.
              </li>
              <li className="flex items-start gap-2.5">
                <Lock className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                Helmet security headers, CORS allowlisting, and rate-limited endpoints.
              </li>
            </ul>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-16 bg-[#070D1C] border-t border-slate-800/80">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-10 space-y-2">
              <span className="text-xs font-mono uppercase tracking-widest text-cyan-400">
                FAQ
              </span>
              <h2 className="text-3xl font-bold text-white">
                Frequently Asked Questions
              </h2>
            </div>

            <div className="space-y-3">
              {faqs.map((faq, idx) => (
                <div
                  key={faq.q}
                  className="rounded-xl bg-slate-900/70 border border-slate-800 overflow-hidden"
                >
                  <button
                    onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}
                    className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 text-sm font-semibold text-white hover:text-cyan-300 transition"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`w-4 h-4 shrink-0 transition-transform ${
                        openFaq === idx ? 'rotate-180 text-cyan-400' : ''
                      }`}
                    />
                  </button>
                  {openFaq === idx && (
                    <div className="px-5 pb-4 text-sm text-slate-400 leading-relaxed border-t border-slate-800/70 pt-3">
                      {faq.a}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Meet the Developer Section */}
        <section className="py-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10 space-y-2">
            <span className="text-xs font-mono uppercase tracking-widest text-cyan-400">
              Creator & Architect
            </span>
            <h2 className="text-3xl font-bold text-white">Meet the Developer</h2>
          </div>

          <div className="p-8 rounded-2xl bg-gradient-to-br from-[#091328] to-[#070E1F] border border-cyan-500/30 shadow-2xl shadow-cyan-500/10 flex flex-col md:flex-row items-center gap-8">
            <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-3xl font-extrabold text-white shrink-0 shadow-lg shadow-cyan-500/25">
              SK
            </div>

            <div className="flex-1 text-center md:text-left space-y-3">
              <div>
                <h3 className="text-2xl font-bold text-white">Shahil Kumar</h3>
                <p className="text-sm font-medium text-cyan-400">
                  Full-Stack MERN Stack Developer
                </p>
              </div>

              <p className="text-sm text-slate-300 italic bg-slate-900/70 border border-slate-800 px-4 py-2.5 rounded-xl inline-block">
                "I am the original developer of this CyberTrack project."
              </p>

              <div className="flex flex-wrap justify-center md:justify-start gap-4 pt-2">
                <a
                  href="https://github.com/kumarshahial-pixel"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-900 border border-slate-700 hover:border-cyan-400 text-sm text-slate-200 hover:text-cyan-300 transition"
                >
                  <Github className="w-4 h-4 text-cyan-400" />
                  github.com/kumarshahial-pixel
                </a>
                <a
                  href="mailto:kumarshahial@gmail.com"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-900 border border-slate-700 hover:border-cyan-400 text-sm text-slate-200 hover:text-cyan-300 transition"
                >
                  <Mail className="w-4 h-4 text-cyan-400" />
                  kumarshahial@gmail.com
                </a>
                <a
                  href="tel:7482933897"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-900 border border-slate-700 hover:border-cyan-400 text-sm text-slate-200 hover:text-cyan-300 transition"
                >
                  <Phone className="w-4 h-4 text-cyan-400" />
                  7482933897
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default HomePage;
