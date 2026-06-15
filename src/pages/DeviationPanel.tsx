import { useAppStore } from '@/store/useStore';
import {
  BarChart3,
  AlertTriangle,
  Pause,
  Play,
  Shield,
  TrendingDown,
  Users,
  CheckCircle,
} from 'lucide-react';

export default function DeviationPanel() {
  const deviations = useAppStore((s) => s.deviations);
  const pauseEventTasks = useAppStore((s) => s.pauseEventTasks);
  const resumeEventTasks = useAppStore((s) => s.resumeEventTasks);

  const exceeded = deviations.filter((d) => d.exceededThreshold).length;
  const paused = deviations.filter((d) => d.tasksPaused).length;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-bold text-white mb-1 flex items-center gap-3">
          <BarChart3 className="w-7 h-7 text-ion-400" />
          偏差处置面板 <span className="text-gradient">Deviation Panel</span>
        </h1>
        <p className="text-space-300/60 text-sm">
          空间事件预测偏差实时监测 · 自动阈值触发 · 首席科学家通知机制
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { l: '监测事件总数', v: deviations.length, icon: Shield, color: 'from-space-500 to-ion-500' },
          { l: '超阈值事件', v: exceeded, icon: AlertTriangle, color: 'from-solar-500 to-red-500', pulse: exceeded > 0 },
          { l: '已暂停任务', v: paused, icon: Pause, color: 'from-aurora-500 to-violet-500' },
          { l: '平均偏差率', v: `${(deviations.reduce((s, d) => s + d.deviationPercent, 0) / (deviations.length || 1)).toFixed(1)}%`, icon: TrendingDown, color: 'from-stable-500 to-emerald-500' },
        ].map((k) => (
          <div key={k.l} className="glass-card p-5 relative overflow-hidden">
            <div className={`absolute -top-12 -right-12 w-32 h-32 rounded-full bg-gradient-to-br ${k.color} opacity-10 blur-2xl`} />
            <div className="relative">
              <div className="flex items-center justify-between mb-3">
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${k.color} flex items-center justify-center shadow-glow ${k.pulse ? 'animate-pulse' : ''}`}>
                  <k.icon className="w-5 h-5 text-white" />
                </div>
              </div>
              <div className="kpi-value">{k.v}</div>
              <div className="kpi-label mt-1">{k.l}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="glass-card overflow-hidden">
        <div className="px-6 py-4 border-b border-space-500/20 flex items-center justify-between flex-wrap gap-3">
          <h2 className="font-display font-bold text-white flex items-center gap-2">
            <TrendingDown className="w-5 h-5 text-ion-400" />
            预测偏差监测列表
          </h2>
          <div className="flex items-center gap-2 text-xs font-mono text-space-400">
            <Users className="w-4 h-4" />
            超阈值自动通知首席科学家
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr>
                <th>空间事件</th>
                <th>模拟次数</th>
                <th>最近三次预测值</th>
                <th>偏差率</th>
                <th>阈值状态</th>
                <th>任务状态</th>
                <th>首席通知</th>
                <th className="text-right">处置操作</th>
              </tr>
            </thead>
            <tbody>
              {deviations.map((d) => (
                <tr key={d.eventName} className={d.exceededThreshold ? 'bg-solar-500/5' : ''}>
                  <td className="font-medium text-white">{d.eventName}</td>
                  <td className="font-mono text-space-200">{d.simulationCount}</td>
                  <td>
                    <div className="flex items-center gap-2 font-mono text-xs">
                      {d.lastThreePredictions.map((p, i) => (
                        <span key={i} className="px-2 py-1 rounded-lg bg-space-500/10 border border-space-500/15 text-ion-300">
                          {p.toFixed(1)}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td>
                    <div className="flex items-center gap-2">
                      <div className="w-24 progress-track">
                        <div
                          className={`absolute top-0 left-0 h-full rounded-full ${
                            d.deviationPercent >= 15
                              ? 'bg-gradient-to-r from-solar-500 to-red-500'
                              : d.deviationPercent >= 8
                              ? 'bg-gradient-to-r from-solar-400 to-orange-500'
                              : 'bg-gradient-to-r from-stable-500 to-emerald-500'
                          }`}
                          style={{ width: `${Math.min(d.deviationPercent * 5, 100)}%` }}
                        />
                      </div>
                      <span
                        className={`font-mono font-bold text-sm ${
                          d.deviationPercent >= 15
                            ? 'text-red-400'
                            : d.deviationPercent >= 8
                            ? 'text-solar-400'
                            : 'text-stable-400'
                        }`}
                      >
                        {d.deviationPercent.toFixed(1)}%
                      </span>
                    </div>
                  </td>
                  <td>
                    {d.exceededThreshold ? (
                      <span className="badge-l3 badge animate-pulse">超阈值</span>
                    ) : (
                      <span className="badge-completed badge">正常</span>
                    )}
                  </td>
                  <td>
                    {d.tasksPaused ? (
                      <span className="badge badge-rolled_back">已暂停</span>
                    ) : (
                      <span className="badge badge-computing">运行中</span>
                    )}
                  </td>
                  <td>
                    {d.chiefNotifiedAt ? (
                      <span className="text-xs text-space-300 font-mono flex items-center gap-1">
                        <CheckCircle className="w-3 h-3 text-stable-400" />
                        {new Date(d.chiefNotifiedAt).toLocaleTimeString('zh-CN')}
                      </span>
                    ) : (
                      <span className="text-xs text-space-500 font-mono">—</span>
                    )}
                  </td>
                  <td className="text-right">
                    {d.tasksPaused ? (
                      <button
                        onClick={() => resumeEventTasks(d.eventName)}
                        className="btn-success !py-2 !px-4 text-xs inline-flex items-center gap-1.5"
                      >
                        <Play className="w-3.5 h-3.5" />
                        恢复任务
                      </button>
                    ) : (
                      <button
                        onClick={() => pauseEventTasks(d.eventName)}
                        className="btn-secondary !py-2 !px-4 text-xs inline-flex items-center gap-1.5 hover:!text-solar-400"
                        disabled={!d.exceededThreshold}
                      >
                        <Pause className="w-3.5 h-3.5" />
                        暂停任务
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
