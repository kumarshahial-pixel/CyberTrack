import { Link } from 'react-router-dom';
import { ShieldOff, ArrowLeft } from 'lucide-react';

const NotFoundPage = () => {
  return (
    <div className="min-h-screen bg-[#050A15] text-slate-100 flex flex-col items-center justify-center px-4 text-center cyber-grid">
      <div className="p-4 rounded-2xl bg-rose-500/10 border border-rose-500/30 text-rose-400 mb-6">
        <ShieldOff className="w-12 h-12" />
      </div>
      <h1 className="text-6xl font-extrabold font-mono text-white">404</h1>
      <p className="text-xl font-semibold text-cyan-400 mt-2">
        Security Route Not Found
      </p>
      <p className="text-sm text-slate-400 max-w-md mt-2 mb-8">
        The endpoint or page you requested does not exist or has been relocated.
      </p>
      <Link
        to="/"
        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-sm font-semibold hover:from-cyan-400 hover:to-blue-500 transition"
      >
        <ArrowLeft className="w-4 h-4" />
        Return to CyberTrack Home
      </Link>
    </div>
  );
};

export default NotFoundPage;
