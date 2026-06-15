import { useAppStore } from '@/store/useStore';
import { ROLE_LABELS } from '../../shared/types';
import {
  LayoutDashboard,
  ListTodo,
  Activity,
  AlertTriangle,
  CheckSquare,
  FileText,
  Users,
  TrendingUp,
  Clock,
  Zap,
  Orbit,
} from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Dashboard() {
  const todayStats = useAppStore((s) => s.todayStats);
  const radarMetrics = useAppStore((s) => s.radarMetrics);
  const tasks = useAppStore((s) => s.tasks);
  const currentUser = useAppStore((s) => s.currentUser);
  const alerts = useAppStore((s) => s.alerts);

  const pendingTasks = tasks.filter((t) => t.status !== 'completed').slice(0, 5);
  const recentAlerts = alerts.slice(0, 3);

  const kpis = [
    { label: '今日模拟', value: todayStats.totalTasks, icon: ListTodo, color: 'from-space-500 to-ion-500' },
    { label: '完成率', value: `${todayStats.completionRate}%`, icon: CheckSquare, color: 'from-stable-500 to-emerald-500' },
    { label: '预警触发', value: todayStats.alertsTriggered, icon: AlertTriangle, color: 'from-solar-500 to-red-500' },
    { label: '预测准确率', value: `${todayStats.avgPredictionAccuracy}%`, icon: TrendingUp, color: 'from-aurora-500 to-violet-500' },
  ];

  const quickLinks = [
    { to: '/tasks/new', label: '新建模拟', icon: Zap, color: 'from-space-500 via-aurora-500 to-ion-500' },
    { to: '/tasks', label: '任务列表', icon: ListTodo, color: 'from-ion-500 to-cyan-500' },
    { to: '/alerts', label: '预警中心', icon: AlertTriangle, color: 'from-solar-500 to-orange-500' },
    { to: '/reports', label: '报告中心', icon: FileText, color: 'from-aurora-500 to-purple-500' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold text-white mb-1">
            指挥中心 <span className="text-gradient">Dashboard</span>
          </h1>
          <p className="text-space-300/60 text-sm">
            欢迎回来，{currentUser.name} · {ROLE_LABELS[currentUser.role]}
          </p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 rounded-xl glass-card">
          <span className="w-2 h-2 rounded-full bg-stable-400 animate-pulse" />
          <span className="text-xs font-mono text-space-300">
            系统正常 · Kp {todayStats.systemUptimePercent}%
          </span>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((k) => (
          <div key={k.label} className="glass-card p-5 relative overflow-hidden">
            <div className={`absolute -top-10 -right-10 w-28 h-28 rounded-full bg-gradient-to-br ${k.color} opacity-10 blur-2xl`} />
            <div className="relative">
              <div className="flex items-center justify-between mb-4">
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${k.color} flex items-center justify-center shadow-glow`}>
                  <k.icon className="w-5 h-5 text-white" />
                </div>
                <span className="text-xs font-mono text-space-400">TODAY</span>
              </div>
              <div className="kpi-value">{k.value}</div>
              <div className="kpi-label mt-1">{k.label}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {quickLinks.map((q) => (
          <Link
            key={q.to}
            to={q.to}
            className="glass-card p-4 flex items-center gap-3 hover:shadow-card-hover group"
          >
            <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${q.color} flex items-center justify-center shadow-glow group-hover:scale-110 transition-transform`}>
              <q.icon className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="font-semibold text-white text-sm">{q.label}</div>
              <div className="text-xs text-space-400 font-mono">快速入口</div>
            </div>
          </Link>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 glass-card p-6">
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-2">
              <ListTodo className="w-5 h-5 text-ion-400" />
              <h2 className="font-display text-lg font-bold text-white">进行中的任务</h2>
            </div>
            <Link to="/tasks" className="text-sm text-ion-400 hover:text-ion-300">
              查看全部 →
            </Link>
          </div>
          {pendingTasks.length === 0 ? (
            <div className="text-center py-12 text-space-400">
              <Orbit className="w-12 h-12 mx-auto mb-3 opacity-40" />
              <p>暂无进行中的任务</p>
            </div>
          ) : (
            <div className="space-y-3">
              {pendingTasks.map((t) => (
                <Link
                  key={t.id}
                  to={`/tasks/${t.id}`}
                  className="flex items-center gap-4 p-4 rounded-xl bg-space-500/5 border border-space-500/10 hover:bg-space-500/10 hover:border-space-500/20 transition-all"
                >
                  <div className="w-11 h-11 rounded-xl bg-space-500/15 border border-space-500/20 flex items-center justify-center">
                    <Activity className="w-5 h-5 text-aurora-400" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-medium text-white truncate">{t.name}</div>
                    <div className="text-xs text-space-400 font-mono flex items-center gap-2 mt-0.5">
                      <span>{t.eventName}</span>
                      <span className="w-1 h-1 rounded-full bg-space-500/50" />
                      <span>{t.creatorName}</span>
                    </div>
                  </div>
                  <span className={`badge badge-${t.status}`}>
                    {t.status === 'pending' ? '待校验' :
                     t.status === 'meshing' ? '网格生成' :
                     t.status === 'computing' ? '耦合计算' :
                     t.status === 'diagnosing' ? '电场诊断' :
                     t.status === 'analyzing' ? '沉降分析' : t.status}
                  </span>
                  <div className="w-32 hidden md:block">
                    <div className="progress-track">
                      <div className="progress-fill" style={{ width: `${t.progress}%` }} />
                    </div>
                    <div className="text-xs text-space-400 font-mono mt-1 text-right">{t.progress}%</div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>

        <div className="glass-card p-6">
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-solar-400" />
              <h2 className="font-display text-lg font-bold text-white">最新预警</h2>
            </div>
            <Link to="/alerts" className="text-sm text-ion-400 hover:text-ion-300">
              全部 →
            </Link>
          </div>
          {recentAlerts.length === 0 ? (
            <div className="text-center py-12 text-space-400">
              <Users className="w-12 h-12 mx-auto mb-3 opacity-40" />
              <p>暂无预警信息</p>
            </div>
          ) : (
            <div className="space-y-3">
              {recentAlerts.map((a) => (
                <div
                  key={a.id}
                  className="p-4 rounded-xl bg-space-500/5 border border-space-500/10"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className={`badge-${a.level === 'L1' ? 'L1 badge badge-l1' : a.level === 'L2' ? 'L2 badge badge-l2' : 'L3 badge badge-l3'}`}>
                      {a.level} 级预警
                    </span>
                    <span className="text-[10px] font-mono text-space-400 flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {new Date(a.triggeredAt).toLocaleTimeString('zh-CN', {
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </span>
                  </div>
                  <div className="font-medium text-white text-sm">{a.eventName}</div>
                  <div className="text-xs text-space-400 mt-1">
                    触发值 {a.triggerValue.toFixed(2)} / 阈值 {a.thresholdValue.toFixed(2)}
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="divider my-5" />

          <div className="grid grid-cols-2 gap-3">
            {Object.entries({
              完成率: radarMetrics.completionRate,
              准确率: radarMetrics.predictionAccuracy,
              响应速度: radarMetrics.responseSpeed,
              稳定性: radarMetrics.numericalStability,
            }).map(([k, v]) => (
              <div key={k} className="p-3 rounded-xl bg-space-500/5 border border-space-500/10">
                <div className="font-display text-xl font-bold text-gradient">{v}%</div>
                <div className="text-[10px] text-space-400 font-mono uppercase tracking-wider mt-0.5">{k}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
