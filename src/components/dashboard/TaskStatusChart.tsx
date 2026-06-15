import { Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import type { SimulationTask, TaskStatus } from '../../../shared/types';
import { TASK_STATUS_LABELS } from '../../../shared/types';

ChartJS.register(ArcElement, Tooltip, Legend);

interface TaskStatusChartProps {
  tasks: SimulationTask[];
}

const STATUS_COLORS: Record<TaskStatus, string> = {
  pending: '#fcbf49',
  meshing: '#818cf8',
  computing: '#c084fc',
  diagnosing: '#48cae4',
  analyzing: '#a78bfa',
  completed: '#52b788',
  rolled_back: '#f77f00',
};

const STATUS_BG_COLORS: Record<TaskStatus, string> = {
  pending: 'rgba(252, 191, 73, 0.2)',
  meshing: 'rgba(129, 140, 248, 0.2)',
  computing: 'rgba(192, 132, 252, 0.2)',
  diagnosing: 'rgba(72, 202, 228, 0.2)',
  analyzing: 'rgba(167, 139, 250, 0.2)',
  completed: 'rgba(82, 183, 136, 0.2)',
  rolled_back: 'rgba(247, 127, 0, 0.2)',
};

export default function TaskStatusChart({ tasks }: TaskStatusChartProps) {
  const statusCounts: Record<TaskStatus, number> = {
    pending: 0,
    meshing: 0,
    computing: 0,
    diagnosing: 0,
    analyzing: 0,
    completed: 0,
    rolled_back: 0,
  };

  tasks.forEach(task => {
    statusCounts[task.status]++;
  });

  const activeStatuses = (Object.keys(statusCounts) as TaskStatus[]).filter(
    s => statusCounts[s] > 0
  );

  const data = {
    labels: activeStatuses.map(s => TASK_STATUS_LABELS[s]),
    datasets: [
      {
        data: activeStatuses.map(s => statusCounts[s]),
        backgroundColor: activeStatuses.map(s => STATUS_BG_COLORS[s]),
        borderColor: activeStatuses.map(s => STATUS_COLORS[s]),
        borderWidth: 2,
        hoverOffset: 8,
        spacing: 2,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: '68%',
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        backgroundColor: 'rgba(10, 22, 40, 0.95)',
        titleColor: '#e0e7ff',
        bodyColor: '#c7d2fe',
        borderColor: 'rgba(67, 97, 238, 0.3)',
        borderWidth: 1,
        padding: 12,
        cornerRadius: 10,
        titleFont: { size: 13, weight: 600 as const },
        bodyFont: { size: 12 },
        callbacks: {
          label: (context: { raw: unknown }) => ` ${context.raw} 个任务`,
        },
      },
    },
  };

  const total = tasks.length;
  const completed = statusCounts.completed;
  const active = statusCounts.computing + statusCounts.meshing + statusCounts.diagnosing + statusCounts.analyzing;

  return (
    <div className="glass-card p-6 h-full animate-slide-in-up" style={{ animationDelay: '120ms' }}>
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-lg font-semibold text-white mb-1">任务状态分布</h3>
          <p className="text-xs text-space-300/70">实时模拟任务概览</p>
        </div>
        <div className="flex items-center gap-3 text-xs">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-stable-400" />
            <span className="text-space-200">{completed} 已完成</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-aurora-400 animate-pulse" />
            <span className="text-space-200">{active} 进行中</span>
          </div>
        </div>
      </div>

      <div className="relative h-52 flex items-center justify-center">
        <Doughnut data={data} options={options} />
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <div className="text-4xl font-display font-bold text-gradient">{total}</div>
          <div className="text-[10px] text-space-300/60 uppercase tracking-widest mt-0.5">总任务</div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2 mt-4 pt-4 border-t border-space-500/20">
        {activeStatuses.map(status => (
          <div key={status} className="flex items-center gap-2 py-1.5 px-2 rounded-lg hover:bg-space-500/10 transition-colors">
            <span
              className="w-3 h-3 rounded-sm flex-shrink-0"
              style={{ backgroundColor: STATUS_COLORS[status] }}
            />
            <div className="flex-1 min-w-0">
              <div className="text-xs text-space-200 truncate">{TASK_STATUS_LABELS[status]}</div>
            </div>
            <span className="text-xs font-mono font-semibold text-white">{statusCounts[status]}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
