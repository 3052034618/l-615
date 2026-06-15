import { AlertTriangle, CheckCircle2, XCircle, Clock, ChevronRight, Zap, ShieldAlert } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { Alert, AlertLevel, AlertStatus } from '../../../shared/types';
import { ALERT_LEVEL_LABELS, ALERT_STATUS_LABELS } from '../../../shared/types';

interface RecentAlertsProps {
  alerts: Alert[];
  onViewAlert?: (alertId: string) => void;
}

const LEVEL_STYLES: Record<AlertLevel, { badge: string; dot: string; glow: string }> = {
  L1: { badge: 'badge-l1', dot: 'bg-solar-400', glow: 'shadow-[0_0_12px_rgba(252,191,73,0.3)]' },
  L2: { badge: 'badge-l2', dot: 'bg-orange-500', glow: 'shadow-[0_0_12px_rgba(249,115,22,0.3)]' },
  L3: { badge: 'badge-l3', dot: 'bg-red-500', glow: 'shadow-[0_0_16px_rgba(239,68,68,0.4)]' },
};

const STATUS_ICONS: Record<AlertStatus, React.ElementType> = {
  pending_review: Clock,
  review_approved: CheckCircle2,
  review_rejected: XCircle,
  resolved: CheckCircle2,
};

const STATUS_COLORS: Record<AlertStatus, string> = {
  pending_review: 'text-solar-400',
  review_approved: 'text-stable-400',
  review_rejected: 'text-space-300/60',
  resolved: 'text-ion-400',
};

function formatTriggeredAt(iso: string): string {
  const d = new Date(iso);
  const now = new Date();
  const diffMs = now.getTime() - d.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMins / 60);

  if (diffMins < 1) return '刚刚';
  if (diffMins < 60) return `${diffMins}分钟前`;
  if (diffHours < 24) return `${diffHours}小时前`;
  const mm = String(d.getUTCMonth() + 1).padStart(2, '0');
  const dd = String(d.getUTCDate()).padStart(2, '0');
  const hh = String(d.getUTCHours()).padStart(2, '0');
  const mi = String(d.getUTCMinutes()).padStart(2, '0');
  return `${mm}-${dd} ${hh}:${mi}`;
}

const TRIGGER_LABELS = {
  electric_field: '电场',
  particle_settling: '粒子沉降',
  both: '电场+沉降',
};

export default function RecentAlerts({ alerts, onViewAlert }: RecentAlertsProps) {
  const sortedAlerts = [...alerts]
    .sort((a, b) => new Date(b.triggeredAt).getTime() - new Date(a.triggeredAt).getTime())
    .slice(0, 5);

  const pendingCount = alerts.filter(a => a.status === 'pending_review').length;
  const l3Count = alerts.filter(a => a.level === 'L3').length;

  return (
    <div className="glass-card p-6 h-full flex flex-col animate-slide-in-up" style={{ animationDelay: '360ms' }}>
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-gradient-to-br from-solar-500 to-red-500 text-white shadow-lg relative">
            <ShieldAlert className="w-5 h-5" />
            {pendingCount > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-red-500 border-2 border-space-800 text-white text-[10px] font-bold flex items-center justify-center animate-pulse">
                {pendingCount}
              </span>
            )}
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white mb-0.5">最新预警</h3>
            <p className="text-xs text-space-300/70">
              {pendingCount > 0
                ? `有待复核 ${pendingCount} 条${l3Count > 0 ? ` · 含L3紧急 ${l3Count} 条` : ''}`
                : '全部预警已处理'}
            </p>
          </div>
        </div>
        <button
          className="btn-ghost text-xs flex items-center gap-1"
          onClick={() => alerts[0] && onViewAlert?.(alerts[0].id)}
        >
          预警中心 <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      <div className="flex-1 space-y-3 overflow-y-auto pr-1 scroll-y">
        {sortedAlerts.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-center py-10">
            <div className="w-16 h-16 rounded-2xl bg-stable-500/10 flex items-center justify-center mb-4">
              <CheckCircle2 className="w-8 h-8 text-stable-400" />
            </div>
            <p className="text-space-300/60 text-sm">系统状态良好</p>
            <p className="text-space-300/40 text-xs mt-1">暂无预警触发</p>
          </div>
        ) : (
          sortedAlerts.map((alert, idx) => {
            const levelStyle = LEVEL_STYLES[alert.level];
            const StatusIcon = STATUS_ICONS[alert.status];
            const ratioColor = alert.thresholdRatio >= 2 ? 'text-red-400' : alert.thresholdRatio >= 1.5 ? 'text-orange-400' : 'text-solar-400';
            const isUrgent = alert.level === 'L3' && alert.status === 'pending_review';

            return (
              <div
                key={alert.id}
                className={cn(
                  'group relative p-4 rounded-xl border transition-all duration-300 cursor-pointer',
                  'bg-space-800/40 border-space-500/20',
                  'hover:bg-space-700/50 hover:border-space-400/40',
                  isUrgent && 'border-red-500/40 hover:border-red-500/60 bg-red-500/5'
                )}
                onClick={() => onViewAlert?.(alert.id)}
              >
                {isUrgent && (
                  <div className="absolute inset-0 rounded-xl overflow-hidden pointer-events-none">
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-red-500/10 to-transparent animate-pulse" />
                  </div>
                )}

                <div className="relative z-10">
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className={cn('badge', levelStyle.badge, levelStyle.glow)}>
                        <AlertTriangle className="w-3 h-3" />
                        {alert.level} · {ALERT_LEVEL_LABELS[alert.level]}
                      </span>
                      <span className="text-xs text-space-300/50 font-mono">{alert.id.slice(-6)}</span>
                    </div>
                    <div className="flex items-center gap-1.5 flex-shrink-0">
                      <StatusIcon className={cn('w-4 h-4', STATUS_COLORS[alert.status])} />
                      <span className={cn('text-[11px] font-medium', STATUS_COLORS[alert.status])}>
                        {ALERT_STATUS_LABELS[alert.status]}
                      </span>
                    </div>
                  </div>

                  <div className="mb-3">
                    <h4 className="text-sm font-semibold text-white mb-1 flex items-center gap-2">
                      <Zap className="w-3.5 h-3.5 text-ion-400" />
                      {alert.eventName}
                    </h4>
                    <div className="flex items-center gap-4 text-xs text-space-300/60">
                      <span>触发源: <span className="text-space-200">{TRIGGER_LABELS[alert.triggeredBy]}</span></span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {formatTriggeredAt(alert.triggeredAt)}
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-2 mb-3">
                    <div className="p-2.5 rounded-lg bg-space-700/40 border border-space-500/15 text-center">
                      <div className={cn('text-lg font-display font-bold', ratioColor)}>
                        {alert.thresholdRatio.toFixed(2)}x
                      </div>
                      <div className="text-[10px] text-space-300/50 uppercase tracking-wider">超限倍率</div>
                    </div>
                    <div className="p-2.5 rounded-lg bg-space-700/40 border border-space-500/15 text-center">
                      <div className="text-lg font-display font-bold text-white">
                        {alert.triggerValue.toFixed(1)}
                      </div>
                      <div className="text-[10px] text-space-300/50 uppercase tracking-wider">触发值</div>
                    </div>
                    <div className="p-2.5 rounded-lg bg-space-700/40 border border-space-500/15 text-center">
                      <div className="text-lg font-display font-bold text-space-300">
                        {alert.thresholdValue}
                      </div>
                      <div className="text-[10px] text-space-300/50 uppercase tracking-wider">阈值</div>
                    </div>
                  </div>

                  {alert.status !== 'pending_review' && alert.reviewComment && (
                    <div className="p-2.5 rounded-lg bg-space-700/30 border border-space-500/15">
                      <p className="text-[11px] text-space-200/80 leading-relaxed line-clamp-2">
                        <span className="text-space-300/60">{alert.reviewerName}：</span>
                        {alert.reviewComment}
                      </p>
                    </div>
                  )}

                  {alert.status === 'pending_review' && (
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-xs text-space-300/60">
                        {alert.autoAdjusted && (
                          <span className="px-2 py-0.5 rounded-full bg-ion-500/15 text-ion-400 border border-ion-500/30 text-[10px]">
                            已自动调参
                          </span>
                        )}
                        {alert.resimulated && (
                          <span className="px-2 py-0.5 rounded-full bg-aurora-500/15 text-aurora-400 border border-aurora-500/30 text-[10px]">
                            已重模拟
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-1.5 text-xs text-ion-400 font-medium group-hover:translate-x-0.5 transition-transform">
                        复核处理 <ChevronRight className="w-4 h-4" />
                      </div>
                    </div>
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
