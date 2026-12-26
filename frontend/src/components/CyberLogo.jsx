import { ShieldCheck } from 'lucide-react';

const CyberLogo = ({ size = 'md' }) => {
  const iconSize = size === 'sm' ? 'w-5 h-5' : 'w-6 h-6';
  const textSize = size === 'sm' ? 'text-lg' : 'text-xl';

  return (
    <div className="flex items-center gap-2.5">
      <div className="p-2 rounded-xl bg-gradient-to-br from-cyan-500/20 to-blue-600/20 border border-cyan-500/30 shadow-lg shadow-cyan-500/10">
        <ShieldCheck className={`${iconSize} text-cyan-400`} />
      </div>
      <div className="flex flex-col leading-none">
        <span className={`${textSize} font-bold tracking-tight text-white`}>
          Cyber<span className="text-cyan-400">Track</span>
        </span>
        <span className="text-[10px] font-mono uppercase tracking-widest text-slate-400">
          SecOps Platform
        </span>
      </div>
    </div>
  );
};

export default CyberLogo;
