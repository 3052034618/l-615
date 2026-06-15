import { Link, useParams } from 'react-router-dom';
import { useAppStore } from '@/store/useStore';
import { TASK_STATUS_LABELS } from '../../shared/types';
import {
  ArrowLeft,
  Activity,
  Clock,
  FileText,
  AlertTriangle,
  Play,
  RotateCcw,
  Eye,
  Orbit,
  User,
} from 'lucide-react';

export default function TaskDetail() {
  const { id } = useParams<{ id: string }>();
  const task = useAppStore((s) => s.tasks.find((t) => t.id === id));
  const setSelectedTask = useAppStore((s) => s.setSelectedTask);
  const advanceTaskStatus = useAppStore((s) => s.advanceTaskStatus);
  const retryTask = useAppStore((s) => s.retryTask);
  const getTaskLogs = useAppStore((s) => s.getTaskLogs);
  const alerts = useAppStore((s) => s.alerts.filter((a) => a.taskId === id));

  setSelectedTask(id ?? null);

  if (!task) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-space-400">
        <Orbit className="w-16 h-16 mb-4 opacity-30 animate-spin-slow" />
        <p className="mb-4">任务不存在或已被删除</p>
        <Link to="/tasks" className="btn-secondary">
          返回任务列表
        </Link>
      </div>
    );
  }

  const logs = getTaskLogs(task.id);

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      <div className="flex items-center gap-4">
        <Link
          to="/tasks"
          className="p-2.5 rounded-xl glass-card text-space-300 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-3 flex-wrap">
            <h1 className="font-display text-2xl font-bold text-white truncate">{task.name}</h1>
            <span className={`badge badge-${task.status}`}>{TASK_STATUS_LABELS[task.status]}</span>
          </div>
          <p className="text-space-400 text-sm mt-1 font-mono">
            {task.id} · {task.eventName}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Link
            to={`/tasks/${task.id}/monitor`}
            className="btn-secondary flex items-center gap-2"
          >
            <Eye className="w-4 h-4" />
            实时监控
          </Link>
          {task.status !== 'completed' && (
            <button
              onClick={() => advanceTaskStatus(task.id)}
              className="btn-primary flex items-center gap-2"
            >
              <Play className="w-4 h-4" />
              推进状态
            </button>
          )}
          {task.status === 'rolled_back' && (
            <button
              onClick={() => retryTask(task.id)}
              className="btn-success flex items-center gap-2"
            >
              <RotateCcw className="w-4 h-4" />
              重试任务
            </button>
          )}
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="glass-card p-6">
            <div className="flex items-center gap-2 mb-5">
              <Activity className="w-5 h-5 text-ion-400" />
              <h2 className="font-display text-lg font-bold text-white">任务进度</h2>
            </div>
            <div className="mb-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-space-300">总体进度</span>
                <span className="font-mono text-ion-400 font-bold">{task.progress}%</span>
              </div>
              <div className="progress-track h-3">
                <div className="progress-fill" style={{ width: `${task.progress}%` }} />
              </div>
            </div>
            <div className="grid grid-cols-3 md:grid-cols-6 gap-2">
              {(['pending', 'meshing', 'computing', 'diagnosing', 'analyzing', 'completed'] as const).map((s, i) => {
                const order = ['pending', 'meshing', 'computing', 'diagnosing', 'analyzing', 'completed'];
                const currentIdx = order.indexOf(task.status);
                const thisIdx = order.indexOf(s);
                const done = thisIdx < currentIdx || task.status === 'completed';
                const active = thisIdx === currentIdx && task.status !== 'completed';
                return (
                  <div
                    key={s}
                    className={`p-3 rounded-xl text-center border transition-all
                      ${done
                        ? 'bg-stable-500/10 border-stable-500/30'
                        : active
                        ? 'bg-aurora-500/15 border-aurora-500/40 shadow-glow'
                        : 'bg-space-500/5 border-space-500/15'
                      }`}
                  >
                    <div
                      className={`w-6 h-6 mx-auto mb-1.5 rounded-full flex items-center justify-center text-xs font-bold
                        ${done ? 'bg-stable-500 text-white' : active ? 'bg-aurora-500 text-white animate-pulse' : 'bg-space-600 text-space-400'}`}
                    >
                      {done ? '✓' : i + 1}
                    </div>
                    <div className={`text-[10px] font-medium ${active ? 'text-aurora-300' : done ? 'text-stable-300' : 'text-space-400'}`}>
                      {TASK_STATUS_LABELS[s]}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="glass-card p-6">
            <div className="flex items-center gap-2 mb-5">
              <FileText className="w-5 h-5 text-aurora-400" />
              <h2 className="font-display text-lg font-bold text-white">太阳风参数</h2>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              {[
                { l: 'V 速度', v: `${task.solarWindParams.velocity} km/s` },
                { l: 'n 密度', v: `${task.solarWindParams.density} n/cm³` },
                { l: 'Bx', v: `${task.solarWindParams.magneticFieldBx} nT` },
                { l: 'By', v: `${task.solarWindParams.magneticFieldBy} nT` },
                { l: 'Bz', v: `${task.solarWindParams.magneticFieldBz} nT` },
              ].map((p) => (
                <div key={p.l} className="p-3 rounded-xl bg-space-500/5 border border-space-500/10">
                  <div className="text-[10px] text-space-400 font-mono uppercase mb-1">{p.l}</div>
                  <div className="font-mono text-white font-semibold">{p.v}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-card p-6">
            <div className="flex items-center gap-2 mb-5">
              <Clock className="w-5 h-5 text-space-400" />
              <h2 className="font-display text-lg font-bold text-white">执行日志</h2>
            </div>
            <div className="space-y-2 max-h-80 overflow-y-auto no-scrollbar font-mono text-xs">
              {logs.length === 0 ? (
                <p className="text-space-400 py-4 text-center">暂无日志记录</p>
              ) : (
                logs.map((l) => (
                  <div key={l.id} className="flex items-start gap-3 p-3 rounded-lg bg-space-500/5 border-l-2 border-space-500/30">
                    <span className="text-space-500 flex-shrink-0 tabular-nums">
                      {new Date(l.timestamp).toLocaleTimeString('zh-CN')}
                    </span>
                    <span className={`badge badge-${l.status} flex-shrink-0`}>
                      {TASK_STATUS_LABELS[l.status]}
                    </span>
                    <span className="text-space-200">{l.message}</span>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="glass-card p-6">
            <div className="flex items-center gap-2 mb-4">
              <User className="w-5 h-5 text-space-400" />
              <h3 className="font-display font-bold text-white">任务信息</h3>
            </div>
            <dl className="space-y-3 text-sm">
              <div className="flex justify-between">
                <dt className="text-space-400">创建人</dt>
                <dd className="text-white">{task.creatorName}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-space-400">网格分辨率</dt>
                <dd className="text-white font-mono">{task.meshConfig.minResolutionKm} km</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-space-400">加密层级</dt>
                <dd className="text-white font-mono">L{task.meshConfig.maxRefinementLevel}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-space-400">重试次数</dt>
                <dd className="text-white font-mono">{task.retryCount}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-space-400">创建时间</dt>
                <dd className="text-white font-mono text-xs">{new Date(task.createdAt).toLocaleString('zh-CN')}</dd>
              </div>
              <div className="pt-3 border-t border-space-500/20 flex justify-between items-center">
                <dt className="text-space-400">L1 审批</dt>
                <dd>
                  <span className={`badge ${task.approvalLevel1Status === 'approved' ? 'badge-completed' : task.approvalLevel1Status === 'rejected' ? 'badge-rolled_back' : 'badge-pending'}`}>
                    {task.approvalLevel1Status === 'approved' ? '已通过' : task.approvalLevel1Status === 'rejected' ? '已驳回' : '待审批'}
                  </span>
                </dd>
              </div>
              <div className="flex justify-between items-center">
                <dt className="text-space-400">L2 审批</dt>
                <dd>
                  <span className={`badge ${task.approvalLevel2Status === 'approved' ? 'badge-completed' : task.approvalLevel2Status === 'rejected' ? 'badge-rolled_back' : 'badge-pending'}`}>
                    {task.approvalLevel2Status === 'approved' ? '已通过' : task.approvalLevel2Status === 'rejected' ? '已驳回' : '待审批'}
                  </span>
                </dd>
              </div>
              {task.pushedToOperations && (
                <div className="pt-3 border-t border-space-500/20">
                  <span className="badge badge-completed w-full justify-center">
                    ✓ 已推送至航天器保障系统
                  </span>
                </div>
              )}
            </dl>
          </div>

          {alerts.length > 0 && (
            <div className="glass-card p-6">
              <div className="flex items-center gap-2 mb-4">
                <AlertTriangle className="w-5 h-5 text-solar-400" />
                <h3 className="font-display font-bold text-white">关联预警</h3>
                <span className="badge badge-l1 ml-auto">{alerts.length}</span>
              </div>
              <div className="space-y-2">
                {alerts.map((a) => (
                  <Link
                    key={a.id}
                    to="/alerts"
                    className="block p-3 rounded-xl bg-solar-500/5 border border-solar-500/20 hover:bg-solar-500/10 transition-colors"
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className={`badge-${a.level} badge`}>{a.level} 级</span>
                      <span className="text-[10px] font-mono text-space-400">
                        {new Date(a.triggeredAt).toLocaleTimeString('zh-CN')}
                      </span>
                    </div>
                    <p className="text-sm text-white truncate">{a.eventName}</p>
                    <p className="text-xs text-space-400 mt-0.5">超阈值 {(a.thresholdRatio * 100).toFixed(0)}%</p>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
