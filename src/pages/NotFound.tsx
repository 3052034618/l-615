import { Link } from 'react-router-dom';
import { Orbit, Home, RotateCcw, AlertTriangle } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center relative overflow-hidden bg-space-gradient starfield">
      <div className="absolute -top-40 left-1/4 w-96 h-96 rounded-full bg-aurora-500/10 blur-3xl animate-float-slow" />
      <div className="absolute -bottom-40 right-1/4 w-96 h-96 rounded-full bg-ion-500/10 blur-3xl animate-float-slow" style={{ animationDelay: '2s' }} />

      <div className="relative z-10 text-center px-6 max-w-lg">
        <div className="relative inline-block mb-8">
          <div className="w-24 h-24 mx-auto rounded-3xl bg-gradient-to-br from-space-500 via-aurora-500 to-ion-500 flex items-center justify-center shadow-glow-aurora animate-pulse-glow">
            <Orbit className="w-12 h-12 text-white animate-spin-slow" />
          </div>
          <div className="absolute -inset-3 rounded-3xl bg-gradient-to-br from-space-500/20 via-aurora-500/20 to-ion-500/20 blur-xl -z-10" />
        </div>

        <div className="font-display font-black text-[120px] leading-none mb-2 bg-gradient-to-br from-space-400 via-aurora-400 to-ion-400 bg-clip-text text-transparent">
          404
        </div>

        <h1 className="font-display text-3xl font-bold text-white mb-3">
          信号丢失 · 坐标未找到
        </h1>

        <p className="text-space-300/70 mb-8 leading-relaxed">
          您请求的深空坐标不在当前星图范围内。
          <br />
          可能是导航坐标已偏移，或该空域尚未被探测。
        </p>

        <div className="glass-card p-5 mb-8 text-left">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-solar-400 flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <div className="text-xs font-mono text-space-300/50 uppercase tracking-wider mb-1">
                诊断日志
              </div>
              <code className="block font-mono text-xs text-ion-300/80 space-y-1">
                <div>[ERR_NAV_404] Route coordinates out of bounds</div>
                <div>[SYS] Checking stellar map registry...</div>
                <div>[SYS] No matching sector found in known space</div>
                <div className="text-space-400">[SYS] Return to base coordinates recommended</div>
              </code>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link to="/" className="btn-primary flex items-center justify-center gap-2 w-full sm:w-auto">
            <Home className="w-4 h-4" />
            返回指挥中心
          </Link>
          <button
            onClick={() => window.location.reload()}
            className="btn-secondary flex items-center justify-center gap-2 w-full sm:w-auto"
          >
            <RotateCcw className="w-4 h-4" />
            重新扫描
          </button>
        </div>

        <div className="mt-12 pt-8 border-t border-space-500/20">
          <p className="text-xs text-space-400/50 font-mono">
            MAGNETOSPHERE · v2.6.0 · Sector {Math.floor(Math.random() * 9000 + 1000)}
          </p>
        </div>
      </div>
    </div>
  );
}
