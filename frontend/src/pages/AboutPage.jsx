import { Link } from 'react-router-dom';
import {
  ShieldCheck,
  Database,
  Lock,
  Layers,
  Terminal,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const AboutPage = () => {
  return (
    <div className="min-h-screen bg-[#050A15] text-slate-100 flex flex-col">
      <Navbar />

      <main className="flex-1 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
        <section className="text-center max-w-3xl mx-auto space-y-4">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-mono">
            ABOUT CYBERTRACK
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white">
            Enterprise-Grade Incident Response for Every Organization
          </h1>
          <p className="text-slate-400 text-base sm:text-lg leading-relaxed">
            CyberTrack bridges the gap between security reporters and SOC investigators
            by providing structured threat intake, immutable audit logging, and real-time
            operational analytics.
          </p>
        </section>

        <section className="grid md:grid-cols-3 gap-6">
          {[
            {
              icon: ShieldCheck,
              title: 'Our Mission',
              desc: 'Reduce incident response friction by giving every employee a clear, secure channel to report suspicious activity.',
            },
            {
              icon: Layers,
              title: 'MERN Architecture',
              desc: 'Powered by MongoDB, Express.js, React 18, Vite, Tailwind CSS, and Node.js with RESTful APIs and JWT security.',
            },
            {
              icon: Lock,
              title: 'Defense-in-Depth',
              desc: 'Built with Helmet HTTP headers, Express Rate Limiting, bcrypt password hashing, and strict Multer file validation.',
            },
          ].map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.title}
                className="p-6 rounded-2xl bg-[#081022] border border-slate-800 space-y-3"
              >
                <div className="w-11 h-11 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                  <Icon className="w-5 h-5" />
                </div>
                <h2 className="text-xl font-bold text-white">{card.title}</h2>
                <p className="text-sm text-slate-400 leading-relaxed">{card.desc}</p>
              </div>
            );
          })}
        </section>

        <section className="p-8 rounded-2xl bg-[#081022] border border-slate-800 grid md:grid-cols-2 gap-8 items-center">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-mono text-cyan-400 uppercase">
              <Database className="w-4 h-4" /> Core System Modules
            </div>
            <h2 className="text-2xl font-bold text-white">
              End-to-End Threat Lifecycle Coverage
            </h2>
            <ul className="space-y-2.5 text-sm text-slate-300">
              {[
                'Role-Based Dashboards for Security Reporters & SOC Administrators',
                'Unique Incident ID Generation (CYB-YYYY-XXXX) & Evidence Storage',
                'Full Investigation Audit Logs for Every Status & Severity Change',
                'Real-Time Recharts Analytics Powered by MongoDB Aggregations',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400 mt-0.5 shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="p-6 rounded-xl bg-slate-900/80 border border-slate-800 font-mono text-xs text-slate-300 space-y-2">
            <div className="flex items-center gap-2 text-cyan-400 pb-2 border-b border-slate-800">
              <Terminal className="w-4 h-4" />
              <span>system_architecture.json</span>
            </div>
            <p>{'{'}</p>
            <p className="pl-4">"frontend": "React + Vite + Tailwind + Recharts",</p>
            <p className="pl-4">"backend": "Node.js + Express + Mongoose",</p>
            <p className="pl-4">"auth": "JWT + bcryptjs + RBAC",</p>
            <p className="pl-4">"security": ["Helmet", "RateLimit", "CORS", "Multer"],</p>
            <p className="pl-4">"developer": "Shahil Kumar"</p>
            <p>{'}'}</p>
          </div>
        </section>

        <section className="text-center">
          <Link
            to="/register"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white shadow-lg shadow-cyan-500/20 transition"
          >
            Create Your Security Account
            <ArrowRight className="w-4 h-4" />
          </Link>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default AboutPage;
