import { AlertTriangle, Calendar, TrendingUp } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { AlertTimelineItem, AlertLevel } from '../../../shared/types';
import { ALERT_LEVEL_LABELS } from '../../../shared/types';

interface AlertTimelineProps {
  timeline: AlertTimelineItem[];
}

const LEVEL_COLORS: Record<AlertLevel, { dot: string; line: string; bg: string }> = {
  L1: { dot: 'bg-solar-400', line: 'bg-solar-400/40', bg: 'bg-solar-400/10' },
  L2: { dot: 'bg-orange-500', line: 'bg-orange-500/40', bg: 'bg-orange-500/10' },
  L3: { dot: 'bg-red-500', line: 'bg-red-500/40', bg: 'bg-red-500/10' },
};

export default function AlertTimeline({ timeline }: AlertTimelineProps) {
  const maxCount = Math.max(...timeline.map(t => t.count), 1);
  const totalAlerts = timeline.reduce((sum, t) => sum + t.count, 0);

  return (
    <div className="glass-card p-6 h-full animate-slide-in-up" style={{ animationDelay: '180ms' }}>
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-gradient-to-br from-solar-500 to-red-500 text-white shadow-lg">
            <Calendar className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white mb-0.5">7日预警时间线</h3>
            <p className="text-xs text-space-300/70">空间天气事件预警历史</p>
          </div>
        </div>
        <div className="text-right">
          <div className="flex items-center justify-end gap-1.5">
            <TrendingUp className="w-4 h-4 text-stable-400" />
            <span className="text-2xl font-display font-bold text-gradient">{totalAlerts}</span>
          </div>
          <div className="text-[10px] text-space-300/60 uppercase tracking-widest">7日预警</div>
        </div>
      </div>

      <div className="relative">
        <div className="absolute left-4 top-0 bottom-0 w-px bg-gradient-to-b from-space-500/40 via-aurora-500/30 to-space-500/10" />
        
        <div className="space-y-4">
          {timeline.slice().reverse().map((item, idx) => {
            const colors = LEVEL_COLORS[item.level];
            const barWidth = (item.count / maxCount) * 100;
            const isLatest = idx === 0;
            
            return (
              <div key={idx} className="relative pl-10 group">
                <div className={cn(
                  'absolute left-2.5 top-2.5 w-4 h-4 rounded-full border-2 border-space-800 z-10',
                  colors.dot,
                  isLatest && 'ring-2 ring-offset-2 ring-offset-space-900/50 animate-pulse-glow'
                )} />
                
                <div className={cn(
                  'p-4 rounded-xl border transition-all duration-300',
                  'bg-space-800/40 border-space-500/20',
                  'hover:bg-space-700/50 hover:border-space-400/40'
                )}>
                  <div className="flex items-start justify-between gap-4 mb-2.5">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className={cn(
                        'badge',
                        item.level === 'L1' && 'badge-l1',
                        item.level === 'L2' && 'badge-l2',
                        item.level === 'L3' && 'badge-l3'
                      )}>
                        <AlertTriangle className="w-3 h-3" />
                        {ALERT_LEVEL_LABELS[item.level]}
                      </span>
                      <span className="text-sm font-semibold text-white">{item.eventName}</span>
                    </div>
                    <div className="flex items-baseline gap-1.5 flex-shrink-0">
                      <span className="text-xl font-display font-bold text-white">{item.count}</span>
                      <span className="text-[10px] text-space-300/60 uppercase tracking-wider">次</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <div className="flex-1 h-2 rounded-full bg-space-700/80 overflow-hidden">
                      <div
                        className={cn('h-full rounded-full transition-all duration-500', colors.dot)}
                        style={{ width: `${barWidth}%` }}
                      />
                    </div>
                    <span className="text-xs font-mono text-space-300/70 flex-shrink-0">{item.date}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="flex items-center justify-center gap-6 mt-5 pt-4 border-t border-space-500/20">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-solar-400" />
          <span className="text-xs text-space-300/70">L1 注意级</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-orange-500" />
          <span className="text-xs text-space-300/70">L2 告警级</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-red-500" />
          <span className="text-xs text-space-300/70">L3 紧急级</span>
        </div>
      </div>
    </div>
  );
}
