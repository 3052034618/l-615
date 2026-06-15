import { Link, useParams } from 'react-router-dom';
import { useAppStore } from '@/store/useStore';
import {
  ArrowLeft,
  Activity,
  Zap,
  TrendingUp,
  Orbit,
  RefreshCw,
  Eye,
} from 'lucide-react';
import { useState, useEffect as ReactUseEffect } from 'react';

export default function RealTimeMonitor() {
  const { id } = useParams<{ id: string }>();
  const setActiveMonitoringTask = useAppStore((s) => s.setActiveMonitoringTask);
  const appendMetrics = useAppStore((s) => s.appendMetrics);
  const tasks = useAppStore((s) => s.tasks);

  const taskId = id ?? useAppStore((s) => s.activeMonitoringTaskId);
  const task = tasks.find((t) => t.id === taskId) ?? tasks[0];
  const metricsHistory = useAppStore((s) => s.realtimeMetrics[taskId] ?? []);

  const [tick, setTick] = useState(0);

  ReactUseEffect(() => {
    if (taskId) setActiveMonitoringTask(taskId);
  }, [taskId, setActiveMonitoringTask]);

  ReactUseEffect(() => {
    const t = setInterval(() => {
      if (task && task.status !== 'completed') {
        appendMetrics(task.id, {
          taskId: task.id,
          timestamp: new Date().toISOString(),
          magnetopausePositionRe: 9.5 + Math.random() * 2 - 1,
          crossPolarCapPotentialKV: 80 + Math.random() * 40,
          jouleHeatingRateGW: 200 + Math.random() * 150,
          particleSettlingEnergyTW: 80 + Math.random() * 60,
          electricFieldStrengthMvPerM: 2 + Math.random() * 1.5,
          geomagneticActivityIndex: {
            Kp: 2 + Math.random() * 3,
            Dst: -10 - Math.random() * 20,
            AE: 100 + Math.random() * 200,
          },
        });
      }
      setTick((v) => v + 1);
    }, 2500);
    return () => clearInterval(t);
  }, [task, appendMetrics]);

  const latest = metricsHistory[metricsHistory.length - 1];
  const previous = metricsHistory[metricsHistory.length - 2];

  const delta = (cur?: number, prev?: number): { v: string; up: boolean } => {
    if (!cur || !prev) return { v: '0.00', up: true };
    const d = cur - prev;
    return { v: Math.abs(d).toFixed(2), up: d >= 0 };
  };

  const MetricCard = ({
    label,
    value,
    unit,
    icon: Icon,
    color,
    d,
  }: {
    label: string;
    value: string;
    unit: string;
    icon: typeof Zap;
    color: string;
    d?: { v: string; up: boolean };
  }) => (
    <div className="glass-card p-5 relative overflow-hidden">
      <div className={`absolute -top-12 -right-12 w-32 h-32 rounded-full ${color} opacity-10 blur-2xl`} />
      <div className="relative">
        <div className="flex items-center justify-between mb-3">
          <div className={`w-10 h-10 rounded-xl ${color} flex items-center justify-center shadow-glow`}>
            <Icon className="w-5 h-5 text-white" />
          </div>
          <div className="flex items-center gap-1 text-xs font-mono animate-pulse">
            <RefreshCw className="w-3 h-3 text-stable-400" />
            <span className="text-stable-400">LIVE</span>
          </div>
        </div>
        <div className="flex items-baseline gap-1.5 mb-1">
          <span className="font-display font-black text-3xl text-white tabular-nums">{value}</span>
          <span className="text-xs text-space-400 font-mono">{unit}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-xs text-space-400 uppercase tracking-wider">{label}</span>
          {d && (
            <span
              className={`text-[10px] font-mono flex items-center gap-0.5 ${d.up ? 'text-solar-400' : 'text-ion-400'}`}
            >
              {d.up ? '↑' : '↓'} {d.v}
            </span>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4 flex-wrap">
        <Link
          to={task ? `/tasks/${task.id}` : '/tasks'}
          className="p-2.5 rounded-xl glass-card text-space-300 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-3 flex-wrap">
            <h1 className="font-display text-2xl font-bold text-white truncate flex items-center gap-2">
              <Activity className="w-6 h-6 text-ion-400 animate-pulse" />
              实时监控 <span className="text-gradient">Real-Time Monitor</span>
            </h1>
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-stable-500/10 border border-stable-500/30">
              <span className="w-2 h-2 rounded-full bg-stable-400 animate-ping" />
              <span className="text-xs font-mono text-stable-300">数据采集中 · {tick} cycles</span>
            </span>
          </div>
          {task && (
            <p className="text-space-400 text-sm mt-1 font-mono">
              {task.name} · {task.eventName}
            </p>
          )}
        </div>
        <div className="flex items-center gap-2">
          <button className="btn-secondary flex items-center gap-2">
            <Eye className="w-4 h-4" />
            全屏模式
          </button>
        </div>
      </div>

      {!task ? (
        <div className="glass-card p-24 text-center">
          <Orbit className="w-16 h-16 mx-auto mb-4 text-space-500 opacity-40 animate-spin-slow" />
          <p className="text-space-400 mb-4">请选择一个任务进行监控</p>
          <Link to="/tasks" className="btn-primary inline-flex items-center gap-2">
            前往任务列表
          </Link>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <MetricCard
              label="磁层顶位置"
              value={latest?.magnetopausePositionRe.toFixed(2) ?? '--'}
              unit="Re"
              icon={Orbit}
              color="bg-gradient-to-br from-space-500 to-ion-500"
              d={delta(latest?.magnetopausePositionRe, previous?.magnetopausePositionRe)}
            />
            <MetricCard
              label="极光电位"
              value={latest?.crossPolarCapPotentialKV.toFixed(0) ?? '--'}
              unit="kV"
              icon={Zap}
              color="bg-gradient-to-br from-aurora-500 to-violet-500"
              d={delta(latest?.crossPolarCapPotentialKV, previous?.crossPolarCapPotentialKV)}
            />
            <MetricCard
              label="焦耳加热率"
              value={latest?.jouleHeatingRateGW.toFixed(0) ?? '--'}
              unit="GW"
              icon={TrendingUp}
              color="bg-gradient-to-br from-solar-500 to-orange-500"
              d={delta(latest?.jouleHeatingRateGW, previous?.jouleHeatingRateGW)}
            />
            <MetricCard
              label="粒子沉降"
              value={latest?.particleSettlingEnergyTW.toFixed(1) ?? '--'}
              unit="TW"
              icon={Activity}
              color="bg-gradient-to-br from-stable-500 to-emerald-500"
              d={delta(latest?.particleSettlingEnergyTW, previous?.particleSettlingEnergyTW)}
            />
          </div>

          <div className="grid lg:grid-cols-2 gap-6">
            <div className="glass-card p-6">
              <div className="flex items-center justify-between mb-5">
                <h2 className="font-display text-lg font-bold text-white flex items-center gap-2">
                  <Zap className="w-5 h-5 text-ion-400" />
                  地磁活动指数
                </h2>
                <span className="text-xs font-mono text-space-400">
                  最近 {metricsHistory.length} 个采样点
                </span>
              </div>
              {latest ? (
                <div className="grid grid-cols-3 gap-4">
                  {[
                    { l: 'Kp 指数', v: latest.geomagneticActivityIndex.Kp.toFixed(1), sub: '0-9' },
                    { l: 'Dst 指数', v: `${latest.geomagneticActivityIndex.Dst.toFixed(0)} nT`, sub: '扰动场' },
                    { l: 'AE 指数', v: `${latest.geomagneticActivityIndex.AE.toFixed(0)} nT`, sub: '极光活动' },
                  ].map((x) => (
                    <div key={x.l} className="p-4 rounded-xl bg-space-500/5 border border-space-500/15 text-center">
                      <div className="text-[10px] text-space-400 font-mono uppercase tracking-wider mb-1">{x.l}</div>
                      <div className="font-display text-2xl font-bold text-gradient">{x.v}</div>
                      <div className="text-[10px] text-space-500 mt-1">{x.sub}</div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="py-12 text-center text-space-500">等待数据...</div>
              )}
            </div>

            <div className="glass-card p-6">
              <h2 className="font-display text-lg font-bold text-white mb-5 flex items-center gap-2">
                <Activity className="w-5 h-5 text-aurora-400" />
                实时数据流
              </h2>
              <div className="font-mono text-xs space-y-1.5 max-h-56 overflow-y-auto no-scrollbar">
                {metricsHistory.length === 0 ? (
                  <p className="text-space-500 py-8 text-center">等待数据流...</p>
                ) : (
                  [...metricsHistory].slice(-20).reverse().map((m, i) => (
                    <div key={i} className="flex items-center gap-3 p-2 rounded-lg bg-space-500/5 border border-space-500/10">
                      <span className="text-space-500 tabular-nums flex-shrink-0 text-[10px]">
                        {new Date(m.timestamp).toLocaleTimeString('zh-CN')}
                      </span>
                      <span className="text-ion-300">Rmp={m.magnetopausePositionRe.toFixed(2)}Re</span>
                      <span className="text-aurora-300"> CPCP={m.crossPolarCapPotentialKV.toFixed(0)}kV</span>
                      <span className="text-solar-300"> E={m.electricFieldStrengthMvPerM.toFixed(2)}mV/m</span>
                      <span className="text-stable-300 ml-auto">Kp={m.geomagneticActivityIndex.Kp.toFixed(1)}</span>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
