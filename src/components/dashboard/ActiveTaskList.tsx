import { Clock, User, Zap, Eye, AlertTriangle, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { SimulationTask } from '../../../shared/types';
import { TASK_STATUS_LABELS } from '../../../shared/types';

interface ActiveTaskListProps {
  tasks: SimulationTask[];
  onViewTask?: (taskId: string) => void;
  onViewMonitor?: (taskId: string) => void;
}

function formatTime(iso: string): string {
  const d = new Date(iso);
  const hh = String(d.getUTCHours()).padStart(2, '0');
  const mm = String(d.getUTCMinutes()).padStart(2, '0');
  return `${hh}:${mm}`;
}

export default function ActiveTaskList({ tasks, onViewTask, onViewMonitor }: ActiveTaskListProps) {
  const activeTasks = tasks
    .filter(t => t.status !== 'completed')
    .sort((a, b) => {
      const statusPriority = { computing: 0, diagnosing: 1, analyzing: 2, meshing: 3, pending: 4, rolled_back: 5 };
      return statusPriority[a.status] - statusPriority[b.status];
    })
    .slice(0, 5);

  const hasAlert = (task: SimulationTask) =>
    task.solarWindParams.magneticFieldBz <= -10 ||
    (task.status === 'computing' && task.progress > 30 && task.solarWindParams.magneticFieldBz <= -8);

  return (
    <div className="glass-card p-6 h-full flex flex-col animate-slide-in-up" style={{ animationDelay: '240ms' }}>
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-gradient-to-br from-aurora-500 to-ion-500 text-white shadow-lg">
            <Zap className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white mb-0.5">活跃任务</h3>
            <p className="text-xs text-space-300/70">正在运行的模拟任务</p>
          </div>
        </div>
        <button
          className="btn-ghost text-xs flex items-center gap-1"
          onClick={() => onViewTask?.(activeTasks[0]?.id || '')}
        >
          查看全部 <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      <div className="flex-1 space-y-3 overflow-y-auto pr-1 scroll-y">
        {activeTasks.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-center py-10">
            <div className="w-16 h-16 rounded-2xl bg-space-700/50 flex items-center justify-center mb-4">
              <Zap className="w-8 h-8 text-space-400/50" />
            </div>
            <p className="text-space-300/60 text-sm">暂无活跃任务</p>
            <p className="text-space-300/40 text-xs mt-1">所有任务均已完成或待提交</p>
          </div>
        ) : (
          activeTasks.map((task, idx) => {
            const statusClass = `badge-${task.status}` as const;
            const showMonitor = task.status === 'computing' || task.status === 'diagnosing' || task.status === 'analyzing';
            const hasAlertFlag = hasAlert(task);

            return (
              <div
                key={task.id}
                className={cn(
                  'group relative p-4 rounded-xl border transition-all duration-300',
                  'bg-space-800/40 border-space-500/20',
                  'hover:bg-space-700/50 hover:border-space-400/40',
                  hasAlertFlag && 'border-red-500/30 hover:border-red-500/50'
                )}
                style={{ animationDelay: `${idx * 50}ms` }}
              >
                {hasAlertFlag && (
                  <div className="absolute top-3 right-3 flex items-center gap-1 px-2 py-0.5 rounded-full bg-red-500/15 border border-red-500/30 text-red-400 text-[10px] font-semibold">
                    <AlertTriangle className="w-3 h-3 animate-pulse" />
                    预警中
                  </div>
                )}

                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1.5">
                      <span className={cn('badge', statusClass, '!px-2 !py-0.5 !text-[10px]')}>
                        {TASK_STATUS_LABELS[task.status]}
                      </span>
                      <span className="text-xs text-space-300/50 font-mono">{task.id.slice(-6)}</span>
                    </div>
                    <h4 className="text-sm font-semibold text-white truncate pr-20">{task.name}</h4>
                    <p className="text-xs text-space-300/60 mt-0.5 truncate">{task.eventName}</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 mb-3 text-xs text-space-300/70">
                  <div className="flex items-center gap-1.5">
                    <User className="w-3.5 h-3.5 text-space-400/70" />
                    <span>{task.creatorName}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-space-400/70" />
                    <span>{formatTime(task.createdAt)} UTC</span>
                  </div>
                  {task.estimatedRemainingMinutes && task.status !== 'pending' && task.status !== 'rolled_back' && (
                    <div className="flex items-center gap-1.5 text-ion-400">
                      <Clock className="w-3.5 h-3.5" />
                      <span>剩余 ~{task.estimatedRemainingMinutes}min</span>
                    </div>
                  )}
                </div>

                {task.status !== 'pending' && task.status !== 'rolled_back' && (
                  <div className="mb-3">
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-[11px] text-space-300/60 truncate">{task.currentStage}</span>
                      <span className="text-xs font-mono font-semibold text-white">{task.progress}%</span>
                    </div>
                    <div className="progress-track">
                      <div
                        className={cn(
                          'progress-fill',
                          hasAlertFlag && '!from-red-500 !via-solar-500 !to-solar-400'
                        )}
                        style={{ width: `${task.progress}%` }}
                      />
                    </div>
                  </div>
                )}

                {task.status === 'rolled_back' && task.errorMessage && (
                  <div className="mb-3 p-2.5 rounded-lg bg-solar-600/10 border border-solar-600/20">
                    <p className="text-[11px] text-solar-400 leading-relaxed">⚠️ {task.errorMessage}</p>
                  </div>
                )}

                <div className="flex items-center gap-2">
                  <button
                    className="flex-1 btn-secondary !py-1.5 !px-3 text-xs flex items-center justify-center gap-1.5"
                    onClick={() => onViewTask?.(task.id)}
                  >
                    <Eye className="w-3.5 h-3.5" />
                    详情
                  </button>
                  {showMonitor && (
                    <button
                      className="flex-1 btn-primary !py-1.5 !px-3 text-xs flex items-center justify-center gap-1.5"
                      onClick={() => onViewMonitor?.(task.id)}
                    >
                      <Zap className="w-3.5 h-3.5" />
                      实时监控
                    </button>
                  )}
                  {task.status === 'rolled_back' && (
                    <button className="flex-1 btn-danger !py-1.5 !px-3 text-xs">
                      重试任务
                    </button>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
