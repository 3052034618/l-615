import { Activity, AlertTriangle, CheckCircle2, Clock, Gauge, Server } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { DailyStats } from '../../../shared/types';

interface KPICardsProps {
  stats: DailyStats;
}

interface KPIItem {
  label: string;
  value: string;
  subValue?: string;
  icon: React.ElementType;
  gradient: string;
  iconBg: string;
  trend?: 'up' | 'down' | 'neutral';
  trendValue?: string;
}

export default function KPICards({ stats }: KPICardsProps) {
  const kpis: KPIItem[] = [
    {
      label: '今日任务总数',
      value: stats.totalTasks.toString(),
      subValue: `已完成 ${stats.completedTasks} 个`,
      icon: Activity,
      gradient: 'from-space-500/20 to-ion-500/10',
      iconBg: 'bg-gradient-to-br from-space-500 to-ion-500',
      trend: 'up',
      trendValue: '+23% 较昨日',
    },
    {
      label: '任务完成率',
      value: `${stats.completionRate}%`,
      subValue: `${stats.completedTasks}/${stats.totalTasks} 任务`,
      icon: CheckCircle2,
      gradient: 'from-stable-500/20 to-emerald-500/10',
      iconBg: 'bg-gradient-to-br from-stable-500 to-emerald-500',
      trend: 'up',
      trendValue: '+5.2%',
    },
    {
      label: '预警触发',
      value: stats.alertsTriggered.toString(),
      subValue: `L1:${stats.alertsL1} L2:${stats.alertsL2} L3:${stats.alertsL3}`,
      icon: AlertTriangle,
      gradient: 'from-solar-500/20 to-red-500/10',
      iconBg: 'bg-gradient-to-br from-solar-500 to-red-500',
      trend: 'neutral',
      trendValue: '与昨日持平',
    },
    {
      label: '预测精度',
      value: `${stats.avgPredictionAccuracy}%`,
      subValue: '24h滑动平均',
      icon: Gauge,
      gradient: 'from-aurora-500/20 to-violet-500/10',
      iconBg: 'bg-gradient-to-br from-aurora-500 to-violet-500',
      trend: 'up',
      trendValue: '+1.8%',
    },
    {
      label: '预警提前量',
      value: `${stats.avgWarningLeadMinutes}`,
      subValue: '分钟 平均',
      icon: Clock,
      gradient: 'from-ion-500/20 to-cyan-500/10',
      iconBg: 'bg-gradient-to-br from-ion-500 to-cyan-500',
      trend: 'up',
      trendValue: '+8分钟',
    },
    {
      label: '系统可用性',
      value: `${stats.systemUptimePercent}%`,
      subValue: `响应 ${stats.avgResponseMinutes}min`,
      icon: Server,
      gradient: 'from-space-400/20 to-space-600/10',
      iconBg: 'bg-gradient-to-br from-space-400 to-space-600',
      trend: 'neutral',
      trendValue: 'SLA达标',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
      {kpis.map((kpi, idx) => {
        const Icon = kpi.icon;
        return (
          <div
            key={idx}
            className={cn(
              'glass-card p-5 relative overflow-hidden group',
              'animate-slide-in-up'
            )}
            style={{ animationDelay: `${idx * 60}ms` }}
          >
            <div className={cn('absolute inset-0 bg-gradient-to-br opacity-40 group-hover:opacity-60 transition-opacity', kpi.gradient)} />
            
            <div className="relative z-10">
              <div className="flex items-start justify-between mb-4">
                <div className={cn(
                  'p-2.5 rounded-xl text-white shadow-lg',
                  kpi.iconBg
                )}>
                  <Icon className="w-5 h-5" />
                </div>
                {kpi.trend && (
                  <span className={cn(
                    'text-[11px] font-medium px-2 py-1 rounded-full',
                    kpi.trend === 'up' && 'bg-stable-500/15 text-stable-400 border border-stable-500/30',
                    kpi.trend === 'down' && 'bg-red-500/15 text-red-400 border border-red-500/30',
                    kpi.trend === 'neutral' && 'bg-space-500/20 text-space-300 border border-space-500/30'
                  )}>
                    {kpi.trend === 'up' && '↑ '}
                    {kpi.trend === 'down' && '↓ '}
                    {kpi.trendValue}
                  </span>
                )}
              </div>
              
              <div className="kpi-value mb-1.5">{kpi.value}</div>
              <div className="kpi-label mb-1">{kpi.label}</div>
              {kpi.subValue && (
                <div className="text-xs text-space-300/60 font-mono">{kpi.subValue}</div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
