import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Orbit, Mail, Lock, Eye, EyeOff, Sparkles, ShieldCheck, Zap } from 'lucide-react';
import { useAppStore } from '@/store/useStore';

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const login = useAppStore((s) => s.login);

  const [email, setEmail] = useState('admin@magneto.space');
  const [password, setPassword] = useState('space2026');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const redirectTo = (location.state as { from?: string })?.from || '/';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    await new Promise((r) => setTimeout(r, 800));

    const ok = login(email, password);
    setLoading(false);

    if (ok) {
      navigate(redirectTo, { replace: true });
    } else {
      setError('账号或密码错误，请重试');
    }
  };

  const features = [
    { icon: Zap, title: '实时耦合计算', desc: '毫秒级磁层-电离层双向耦合数值模拟' },
    { icon: ShieldCheck, title: '三级预警体系', desc: 'L1/L2/L3 分级预警 + 智能参数自校正' },
    { icon: Sparkles, title: 'AI推荐引擎', desc: '历史相似匹配 + 最优参数方案推荐' },
  ];

  return (
    <div className="min-h-screen w-full flex relative overflow-hidden">
      <div className="absolute inset-0 bg-space-gradient starfield" />

      <div className="absolute -top-40 -left-40 w-96 h-96 rounded-full bg-aurora-500/20 blur-3xl animate-float-slow" />
      <div className="absolute -bottom-40 -right-40 w-96 h-96 rounded-full bg-ion-500/20 blur-3xl animate-float-slow" style={{ animationDelay: '2s' }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-space-500/10 blur-3xl" />

      <div className="relative z-10 w-full lg:w-1/2 flex items-center justify-center p-6 lg:p-12">
        <div className="w-full max-w-md">
          <div className="flex items-center gap-3 mb-10">
            <div className="relative">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-space-500 via-aurora-500 to-ion-500 flex items-center justify-center shadow-glow">
                <Orbit className="w-6 h-6 text-white" />
              </div>
              <div className="absolute -inset-1 rounded-2xl bg-gradient-to-br from-space-500/30 via-aurora-500/30 to-ion-500/30 blur-lg -z-10" />
            </div>
            <div>
              <h1 className="font-display text-2xl font-black tracking-wider text-gradient">
                MAGNETOSPHERE
              </h1>
              <p className="text-xs text-space-300/60 tracking-widest font-mono">v2.6.0 · CORE</p>
            </div>
          </div>

          <div className="glass-card p-8 aurora-glow">
            <div className="mb-8">
              <h2 className="font-display text-2xl font-bold text-white mb-2">系统认证</h2>
              <p className="text-sm text-space-300/70">
                磁层-电离层耦合模拟与空间电场智能预测平台
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="input-label">账号邮箱</label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-space-400" />
                  <input
                    type="email"
                    className="input-field pl-10"
                    placeholder="physicist@magneto.space"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div>
                <label className="input-label">访问密钥</label>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-space-400" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    className="input-field pl-10 pr-11"
                    placeholder="••••••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-space-400 hover:text-space-200 transition-colors"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {error && (
                <div className="px-4 py-3 rounded-xl bg-solar-600/15 border border-solar-500/30 text-solar-400 text-sm flex items-center gap-2 animate-fade-in">
                  <ShieldCheck className="w-4 h-4 flex-shrink-0" />
                  {error}
                </div>
              )}

              <div className="flex items-center justify-between text-sm">
                <label className="flex items-center gap-2 text-space-300 cursor-pointer select-none">
                  <input type="checkbox" defaultChecked className="w-4 h-4 rounded border-space-500/40 bg-space-700/60 text-space-500 focus:ring-space-500/30" />
                  保持认证会话
                </label>
                <a href="#" className="text-ion-400 hover:text-ion-300 transition-colors">
                  密钥找回
                </a>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="btn-primary w-full flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <Orbit className="w-4 h-4 animate-spin" />
                    认证中...
                  </>
                ) : (
                  <>
                    <ShieldCheck className="w-4 h-4" />
                    建立安全连接
                  </>
                )}
              </button>
            </form>

            <div className="divider my-6" />

            <div className="text-center text-xs text-space-300/50 font-mono">
              <p>DEMO CREDENTIALS · 演示账号</p>
              <p className="mt-1 text-space-300/70">admin@magneto.space / space2026</p>
            </div>
          </div>

          <p className="mt-8 text-center text-xs text-space-300/40 font-mono">
            © 2026 Space Weather Research Lab · All systems operational
          </p>
        </div>
      </div>

      <div className="relative z-10 hidden lg:flex w-1/2 items-center justify-center p-12">
        <div className="max-w-lg space-y-10">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-space-500/15 border border-space-500/30 text-space-300 text-xs font-mono">
              <span className="w-1.5 h-1.5 rounded-full bg-stable-400 animate-pulse" />
              SYSTEM ONLINE · Kp 2.3 · Dst -8 nT
            </div>
            <h2 className="font-display text-5xl font-black leading-tight">
              <span className="text-gradient">深空之眼</span>
              <br />
              <span className="text-white">洞察空间天气</span>
            </h2>
            <p className="text-space-300/70 text-lg leading-relaxed">
              面向全球空间物理学家与航天器运行保障团队的
              全流程智能化磁层-电离层耦合模拟解决方案。
            </p>
          </div>

          <div className="space-y-4">
            {features.map((f) => (
              <div
                key={f.title}
                className="flex items-start gap-4 p-5 glass-card"
              >
                <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-space-500/20 to-aurora-500/20 border border-space-500/30 flex items-center justify-center flex-shrink-0">
                  <f.icon className="w-5 h-5 text-ion-400" />
                </div>
                <div>
                  <h3 className="font-display font-semibold text-white mb-1">{f.title}</h3>
                  <p className="text-sm text-space-300/60">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-3 gap-4">
            {[
              { v: '1,247', l: '累计模拟' },
              { v: '98.6%', l: '预测准确率' },
              { v: '< 3min', l: '平均响应' },
            ].map((s) => (
              <div key={s.l} className="glass-card p-4 text-center">
                <div className="font-display text-2xl font-bold text-gradient">{s.v}</div>
                <div className="text-xs text-space-300/50 mt-1 font-mono">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
