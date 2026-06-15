import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAppStore } from '@/store/useStore';
import { ROLE_LABELS } from '../../../shared/types';
import {
  Clock,
  Bell,
  ChevronDown,
  LogOut,
  User,
  Settings,
  AlertTriangle,
  ShieldCheck,
  BarChart3,
  Orbit,
  Activity,
} from 'lucide-react';

export default function Topbar() {
  const navigate = useNavigate();
  const currentUser = useAppStore((s) => s.currentUser);
  const logout = useAppStore((s) => s.logout);
  const alerts = useAppStore((s) => s.alerts);
  const pendingApprovals = useAppStore((s) => s.pendingApprovalTasks);
  const deviations = useAppStore((s) => s.deviations);

  const [now, setNow] = useState(new Date());
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [alertPanelOpen, setAlertPanelOpen] = useState(false);
  const userMenuRef = useRef<HTMLDivElement>(null);
  const alertPanelRef = useRef<HTMLDivElement>(null);

  const pendingAlerts = alerts.filter((a) => a.status === 'pending_review');
  const pendingDeviations = deviations.filter((d) => d.exceededThreshold);
  const totalUnread = pendingAlerts.length + pendingApprovals.length + pendingDeviations.length;

  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (userMenuRef.current && !userMenuRef.current.contains(e.target as Node)) {
        setUserMenuOpen(false);
      }
      if (alertPanelRef.current && !alertPanelRef.current.contains(e.target as Node)) {
        setAlertPanelOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/login', { replace: true });
  };

  const getInitials = (name: string) =>
    name
      .split(/\s+/)
      .map((p) => p[0])
      .slice(0, 2)
      .join('')
      .toUpperCase();

  const formatDate = (d: Date) => {
    const pad = (n: number) => String(n).padStart(2, '0');
    return {
      date: `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`,
      time: `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`,
      weekday: ['周日', '周一', '周二', '周三', '周四', '周五', '周六'][d.getDay()],
    };
  };

  const { date, time, weekday } = formatDate(now);

  const alertItems = [
    ...pendingAlerts.slice(0, 3).map((a) => ({
      id: `a-${a.id}`,
      type: '预警' as const,
      level: a.level,
      title: a.eventName,
      desc: `触发值: ${a.triggerValue.toFixed(2)} / 阈值: ${a.thresholdValue.toFixed(2)}`,
      time: a.triggeredAt,
      path: '/alerts',
      icon: AlertTriangle,
    })),
    ...pendingApprovals.slice(0, 2).map((t) => ({
      id: `ap-${t.id}`,
      type: '审批' as const,
      level: 'L2' as const,
      title: t.name,
      desc: `任务状态: ${t.status} · 等待审批`,
      time: t.createdAt,
      path: '/approvals',
      icon: ShieldCheck,
    })),
    ...pendingDeviations.slice(0, 2).map((d) => ({
      id: `d-${d.eventName}`,
      type: '偏差' as const,
      level: 'L1' as const,
      title: d.eventName,
      desc: `偏差率: ${d.deviationPercent.toFixed(1)}% · 已超过阈值`,
      time: d.lastChecked,
      path: '/approvals/deviation',
      icon: BarChart3,
    })),
  ].slice(0, 5);

  const levelClass = (l: string) => {
    if (l === 'L3') return 'badge-l3';
    if (l === 'L2') return 'badge-l2';
    return 'badge-l1';
  };

  const iconColorClass = (type: string) => {
    if (type === '预警') return 'text-solar-400';
    if (type === '审批') return 'text-aurora-400';
    return 'text-ion-400';
  };

  return (
    <header className="sticky top-0 z-20">
      <div className="relative h-16">
        <div className="absolute inset-0 bg-glass-gradient backdrop-blur-2xl border-b border-space-500/20" />

        <div className="relative z-10 h-full px-6 flex items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-space-500/10 border border-space-500/20">
              <span className="w-2 h-2 rounded-full bg-stable-400 animate-pulse" />
              <span className="text-xs font-mono text-space-300/80 tracking-wider">
                SYSTEM NOMINAL
              </span>
            </div>
            <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-space-500/10 border border-space-500/20">
              <Activity className="w-3.5 h-3.5 text-ion-400" />
              <span className="text-xs font-mono text-space-300/80">
                Kp 2.3 · Dst -8 nT · AE 145 nT
              </span>
            </div>
          </div>

          <div className="flex-1" />

          <div className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-xl bg-space-500/10 border border-space-500/20">
            <Clock className="w-4 h-4 text-ion-400" />
            <div className="flex items-baseline gap-2">
              <span className="font-mono text-lg font-semibold text-white tabular-nums tracking-wider">
                {time}
              </span>
              <span className="text-xs font-mono text-space-400">
                {date} {weekday}
              </span>
            </div>
          </div>

          <div className="relative" ref={alertPanelRef}>
            <button
              onClick={() => {
                setAlertPanelOpen((v) => !v);
                setUserMenuOpen(false);
              }}
              className={`relative p-2.5 rounded-xl transition-all
                ${alertPanelOpen
                  ? 'bg-aurora-500/15 text-aurora-300 border border-aurora-500/30'
                  : 'text-space-300 hover:text-white hover:bg-space-500/10 border border-transparent'
                }`}
            >
              <Bell className="w-5 h-5" />
              {totalUnread > 0 && (
                <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-solar-500 text-white text-[10px] font-bold flex items-center justify-center shadow-glow-danger animate-pulse">
                  {totalUnread > 99 ? '99+' : totalUnread}
                </span>
              )}
            </button>

            {alertPanelOpen && (
              <div className="absolute right-0 top-full mt-3 w-96 glass-card overflow-hidden animate-fade-in shadow-card-hover">
                <div className="flex items-center justify-between px-5 py-4 border-b border-space-500/20">
                  <div className="flex items-center gap-2">
                    <Bell className="w-4 h-4 text-ion-400" />
                    <span className="font-display font-semibold text-white">通知中心</span>
                  </div>
                  <span className="text-xs font-mono text-space-400">{totalUnread} 待处理</span>
                </div>

                <div className="max-h-80 overflow-y-auto no-scrollbar">
                  {alertItems.length === 0 ? (
                    <div className="px-5 py-12 text-center">
                      <Orbit className="w-10 h-10 text-space-500 mx-auto mb-3" />
                      <p className="text-sm text-space-300/60">暂无待处理通知</p>
                    </div>
                  ) : (
                    <ul>
                      {alertItems.map((item) => (
                        <li key={item.id}>
                          <Link
                            to={item.path}
                            onClick={() => setAlertPanelOpen(false)}
                            className="flex items-start gap-3 px-5 py-3.5 hover:bg-space-500/10 border-b border-space-500/10 transition-colors last:border-b-0"
                          >
                            <div className={`w-9 h-9 rounded-lg bg-space-500/10 border border-space-500/20 flex items-center justify-center flex-shrink-0 ${iconColorClass(item.type)}`}>
                              <item.icon className="w-4 h-4" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2 mb-1">
                                <span className={`text-[10px] ${levelClass(item.level)}`}>
                                  {item.type} {item.level}
                                </span>
                                <span className="text-[10px] font-mono text-space-400/60">
                                  {new Date(item.time).toLocaleTimeString('zh-CN', {
                                    hour: '2-digit',
                                    minute: '2-digit',
                                  })}
                                </span>
                              </div>
                              <p className="text-sm font-medium text-white truncate">{item.title}</p>
                              <p className="text-xs text-space-300/60 truncate mt-0.5">{item.desc}</p>
                            </div>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="p-3 border-t border-space-500/20">
                  <Link
                    to="/alerts"
                    onClick={() => setAlertPanelOpen(false)}
                    className="block text-center text-sm text-ion-400 hover:text-ion-300 font-medium py-2 rounded-lg hover:bg-ion-500/10 transition-colors"
                  >
                    查看全部通知 →
                  </Link>
                </div>
              </div>
            )}
          </div>

          <div className="relative" ref={userMenuRef}>
            <button
              onClick={() => {
                setUserMenuOpen((v) => !v);
                setAlertPanelOpen(false);
              }}
              className={`flex items-center gap-3 px-3 py-1.5 rounded-xl transition-all
                ${userMenuOpen
                  ? 'bg-space-500/15 border border-space-500/30'
                  : 'hover:bg-space-500/10 border border-transparent'
                }`}
            >
              <div className="relative">
                {currentUser.avatar ? (
                  <img
                    src={currentUser.avatar}
                    alt={currentUser.name}
                    className="w-8 h-8 rounded-lg object-cover border border-space-500/40"
                  />
                ) : (
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-aurora-500 to-space-500 flex items-center justify-center text-white text-xs font-bold border border-space-500/40">
                    {getInitials(currentUser.name)}
                  </div>
                )}
                <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-stable-400 border-2 border-space-800" />
              </div>
              <div className="hidden md:block text-left">
                <div className="text-sm font-medium text-white leading-tight">{currentUser.name}</div>
                <div className="text-[10px] font-mono text-space-400">{ROLE_LABELS[currentUser.role]}</div>
              </div>
              <ChevronDown
                className={`w-4 h-4 text-space-400 transition-transform ${userMenuOpen ? 'rotate-180' : ''}`}
              />
            </button>

            {userMenuOpen && (
              <div className="absolute right-0 top-full mt-3 w-64 glass-card overflow-hidden animate-fade-in shadow-card-hover">
                <div className="px-5 py-4 border-b border-space-500/20 bg-space-500/5">
                  <div className="flex items-center gap-3">
                    {currentUser.avatar ? (
                      <img
                        src={currentUser.avatar}
                        alt={currentUser.name}
                        className="w-11 h-11 rounded-xl object-cover border border-space-500/40"
                      />
                    ) : (
                      <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-aurora-500 to-space-500 flex items-center justify-center text-white font-bold border border-space-500/40">
                        {getInitials(currentUser.name)}
                      </div>
                    )}
                    <div className="flex-1 min-w-0">
                      <div className="font-semibold text-white truncate">{currentUser.name}</div>
                      <div className="text-xs text-space-400 truncate">{currentUser.email}</div>
                      <div className="text-[10px] font-mono text-aurora-400 mt-0.5">
                        {ROLE_LABELS[currentUser.role]}
                      </div>
                    </div>
                  </div>
                </div>

                <ul className="p-2">
                  <li>
                    <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-space-200 hover:bg-space-500/10 hover:text-white transition-colors">
                      <User className="w-4 h-4 text-space-400" />
                      个人资料
                    </button>
                  </li>
                  <li>
                    <Link
                      to="/admin/settings"
                      onClick={() => setUserMenuOpen(false)}
                      className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-space-200 hover:bg-space-500/10 hover:text-white transition-colors"
                    >
                      <Settings className="w-4 h-4 text-space-400" />
                      系统设置
                    </Link>
                  </li>
                </ul>

                <div className="p-2 border-t border-space-500/20">
                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-solar-400 hover:bg-solar-500/10 transition-colors"
                  >
                    <LogOut className="w-4 h-4" />
                    退出登录
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
