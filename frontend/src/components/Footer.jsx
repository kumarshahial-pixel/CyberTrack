import { Link } from 'react-router-dom';
import { Lock, Shield, Github, Mail, Phone } from 'lucide-react';
import CyberLogo from './CyberLogo';

const Footer = () => {
  return (
    <footer className="bg-[#040812] border-t border-slate-800/80 text-slate-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2 space-y-4">
            <CyberLogo />
            <p className="text-sm text-slate-400 max-w-md leading-relaxed">
              CyberTrack is an enterprise-grade Security Incident Management System
              designed for rapid threat reporting, real-time investigation tracking,
              and actionable SOC analytics.
            </p>
            <div className="flex items-center gap-4 text-xs font-mono text-cyan-400/90">
              <span className="inline-flex items-center gap-1.5">
                <Lock className="w-3.5 h-3.5" /> JWT + RBAC Protected
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Shield className="w-3.5 h-3.5" /> End-to-End Audit Logs
              </span>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white mb-4">Platform</h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/" className="hover:text-cyan-400 transition">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-cyan-400 transition">
                  About CyberTrack
                </Link>
              </li>
              <li>
                <Link to="/report-incident" className="hover:text-cyan-400 transition">
                  Report an Incident
                </Link>
              </li>
              <li>
                <Link to="/login" className="hover:text-cyan-400 transition">
                  Security Portal Login
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white mb-4">Developer</h4>
            <ul className="space-y-2.5 text-sm">
              <li className="text-slate-200 font-medium">Shahil Kumar</li>
              <li>
                <a
                  href="https://github.com/kumarshahial-pixel"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 hover:text-cyan-400 transition"
                >
                  <Github className="w-4 h-4" />
                  github.com/kumarshahial-pixel
                </a>
              </li>
              <li>
                <a
                  href="mailto:kumarshahial@gmail.com"
                  className="inline-flex items-center gap-2 hover:text-cyan-400 transition"
                >
                  <Mail className="w-4 h-4" />
                  kumarshahial@gmail.com
                </a>
              </li>
              <li>
                <a
                  href="tel:7482933897"
                  className="inline-flex items-center gap-2 hover:text-cyan-400 transition"
                >
                  <Phone className="w-4 h-4" />
                  7482933897
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            © {new Date().getFullYear()} CyberTrack Security Incident Management System.
            Built by Shahil Kumar.
          </p>
          <p className="font-mono">STATUS: ALL SYSTEMS OPERATIONAL</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
