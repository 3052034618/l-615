import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Tooltip } from 'recharts';
import type { RadarMetrics } from '../../../shared/types';

interface PerformanceRadarProps {
  metrics: RadarMetrics;
}

export default function PerformanceRadar({ metrics }: PerformanceRadarProps) {
  const data = [
    { subject: '任务完成率', value: metrics.completionRate, fullMark: 100 },
    { subject: '预测精度', value: metrics.predictionAccuracy, fullMark: 100 },
    { subject: '预警提前', value: metrics.warningLeadTime, fullMark: 100 },
    { subject: '响应速度', value: metrics.responseSpeed, fullMark: 100 },
    { subject: '数值稳定', value: metrics.numericalStability, fullMark: 100 },
    { subject: '系统可用', value: metrics.systemAvailability, fullMark: 100 },
  ];

  const avgScore = Math.round(
    Object.values(metrics).reduce((a, b) => a + b, 0) / Object.values(metrics).length
  );

  return (
    <div className="glass-card p-6 h-full animate-slide-in-up" style={{ animationDelay: '60ms' }}>
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-lg font-semibold text-white mb-1">系统性能雷达</h3>
          <p className="text-xs text-space-300/70">六维综合能力评估</p>
        </div>
        <div className="text-right">
          <div className="text-3xl font-display font-bold text-gradient">{avgScore}</div>
          <div className="text-[10px] text-space-300/60 uppercase tracking-widest">综合评分</div>
        </div>
      </div>

      <div className="h-64 -mt-2">
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart data={data} cx="50%" cy="50%" outerRadius="78%">
            <defs>
              <linearGradient id="radarGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#4361ee" stopOpacity={0.6} />
                <stop offset="50%" stopColor="#7209b7" stopOpacity={0.5} />
                <stop offset="100%" stopColor="#48cae4" stopOpacity={0.6} />
              </linearGradient>
              <filter id="radarGlow">
                <feGaussianBlur stdDeviation="3" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>
            <PolarGrid stroke="rgba(129, 140, 248, 0.15)" />
            <PolarAngleAxis
              dataKey="subject"
              tick={{ fill: '#a5b4fc', fontSize: 11, fontWeight: 500 }}
              axisLine={false}
            />
            <PolarRadiusAxis
              angle={90}
              domain={[0, 100]}
              tick={{ fill: '#818cf8', fontSize: 9 }}
              axisLine={false}
              tickCount={5}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: 'rgba(10, 22, 40, 0.95)',
                border: '1px solid rgba(67, 97, 238, 0.3)',
                borderRadius: '12px',
                color: '#e0e7ff',
                fontSize: '12px',
                boxShadow: '0 4px 20px rgba(0,0,0,0.4)',
              }}
              formatter={(value: number) => [`${value}分`, '得分']}
              labelStyle={{ color: '#c7d2fe', fontWeight: 600, marginBottom: '4px' }}
            />
            <Radar
              name="性能"
              dataKey="value"
              stroke="url(#radarGradient)"
              strokeWidth={2.5}
              fill="url(#radarGradient)"
              fillOpacity={0.35}
              filter="url(#radarGlow)"
            />
          </RadarChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-3 gap-3 mt-2 pt-4 border-t border-space-500/20">
        {Object.entries(metrics).map(([key, value], idx) => {
          const labels: Record<string, string> = {
            completionRate: '完成率',
            predictionAccuracy: '精度',
            warningLeadTime: '提前量',
            responseSpeed: '响应',
            numericalStability: '稳定',
            systemAvailability: '可用',
          };
          return (
            <div key={key} className="flex items-center gap-2">
              <div className="flex-1 h-1.5 rounded-full bg-space-700/80 overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-space-500 via-aurora-500 to-ion-500"
                  style={{ width: `${value}%` }}
                />
              </div>
              <div className="flex items-baseline gap-1">
                <span className="text-xs font-mono font-semibold text-white">{value}</span>
                <span className="text-[10px] text-space-300/50">{labels[key]}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
