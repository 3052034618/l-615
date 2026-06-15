import { useState } from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Area,
  AreaChart,
} from 'recharts';
import { Activity, TrendingUp, Layers } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { RealTimeMetrics } from '../../../shared/types';

interface MetricsTrendProps {
  metrics: RealTimeMetrics[];
}

type MetricKey = 'electricField' | 'crossPolarCap' | 'jouleHeating' | 'particleSettling';

const METRIC_CONFIG: Record<MetricKey, {
  label: string;
  color: string;
  unit: string;
  yAxisKey: keyof RealTimeMetrics | ((m: RealTimeMetrics) => number);
  gradientId: string;
}> = {
  electricField: {
    label: '电场强度',
    color: '#7209b7',
    unit: 'mV/m',
    yAxisKey: 'electricFieldStrengthMvPerM',
    gradientId: 'efieldGrad',
  },
  crossPolarCap: {
    label: '跨极盖电位',
    color: '#48cae4',
    unit: 'kV',
    yAxisKey: 'crossPolarCapPotentialKV',
    gradientId: 'cppGrad',
  },
  jouleHeating: {
    label: '焦耳加热',
    color: '#f77f00',
    unit: 'GW',
    yAxisKey: 'jouleHeatingRateGW',
    gradientId: 'jouleGrad',
  },
  particleSettling: {
    label: '粒子沉降',
    color: '#52b788',
    unit: 'TW',
    yAxisKey: 'particleSettlingEnergyTW',
    gradientId: 'settlingGrad',
  },
};

function getMetricValue(m: RealTimeMetrics, key: MetricKey): number {
  const cfg = METRIC_CONFIG[key];
  if (typeof cfg.yAxisKey === 'function') return cfg.yAxisKey(m);
  return m[cfg.yAxisKey] as number;
}

function formatTimestamp(iso: string): string {
  const d = new Date(iso);
  const hh = String(d.getUTCHours()).padStart(2, '0');
  const mm = String(d.getUTCMinutes()).padStart(2, '0');
  return `${hh}:${mm}`;
}

export default function MetricsTrend({ metrics }: MetricsTrendProps) {
  const [selectedMetric, setSelectedMetric] = useState<MetricKey>('electricField');

  const chartData = metrics.map(m => ({
    time: formatTimestamp(m.timestamp),
    electricField: getMetricValue(m, 'electricField'),
    crossPolarCap: getMetricValue(m, 'crossPolarCap'),
    jouleHeating: getMetricValue(m, 'jouleHeating'),
    particleSettling: getMetricValue(m, 'particleSettling'),
    kp: m.geomagneticActivityIndex.Kp,
  }));

  const currentMetric = METRIC_CONFIG[selectedMetric];
  const currentValues = chartData.map(d => d[selectedMetric] as number);
  const currentMax = Math.max(...currentValues);
  const currentMin = Math.min(...currentValues);
  const currentAvg = currentValues.reduce((a, b) => a + b, 0) / currentValues.length;
  const latest = currentValues[currentValues.length - 1];
  const prev = currentValues[currentValues.length - 2] || latest;
  const delta = ((latest - prev) / (prev || 1)) * 100;

  return (
    <div className="glass-card p-6 h-full flex flex-col animate-slide-in-up" style={{ animationDelay: '300ms' }}>
      <div className="flex items-start justify-between mb-4 flex-wrap gap-3">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-gradient-to-br from-space-500 to-aurora-500 text-white shadow-lg">
            <Activity className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white mb-0.5">实时指标趋势</h3>
            <p className="text-xs text-space-300/70">主模拟任务核心物理量</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="text-right">
            <div className="flex items-baseline gap-1.5 justify-end">
              <span className="text-2xl font-display font-bold" style={{ color: currentMetric.color }}>
                {latest.toFixed(2)}
              </span>
              <span className="text-[10px] text-space-300/60 font-medium">{currentMetric.unit}</span>
              {delta !== 0 && (
                <span className={cn(
                  'text-[10px] font-semibold',
                  delta > 0 ? 'text-red-400' : 'text-stable-400'
                )}>
                  {delta > 0 ? '↑' : '↓'} {Math.abs(delta).toFixed(1)}%
                </span>
              )}
            </div>
            <div className="text-[10px] text-space-300/60 uppercase tracking-wider mt-0.5">当前值</div>
          </div>

          <div className="grid grid-cols-3 gap-2 text-center text-xs">
            <div className="px-3 py-1.5 rounded-lg bg-space-700/40 border border-space-500/20">
              <div className="text-[10px] text-space-300/50 mb-0.5">MAX</div>
              <div className="font-mono font-semibold text-white">{currentMax.toFixed(1)}</div>
            </div>
            <div className="px-3 py-1.5 rounded-lg bg-space-700/40 border border-space-500/20">
              <div className="text-[10px] text-space-300/50 mb-0.5">AVG</div>
              <div className="font-mono font-semibold text-white">{currentAvg.toFixed(1)}</div>
            </div>
            <div className="px-3 py-1.5 rounded-lg bg-space-700/40 border border-space-500/20">
              <div className="text-[10px] text-space-300/50 mb-0.5">MIN</div>
              <div className="font-mono font-semibold text-white">{currentMin.toFixed(1)}</div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2 mb-4 flex-wrap">
        {(Object.keys(METRIC_CONFIG) as MetricKey[]).map(key => (
          <button
            key={key}
            onClick={() => setSelectedMetric(key)}
            className={cn(
              'px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 flex items-center gap-1.5',
              selectedMetric === key
                ? 'text-white shadow-lg'
                : 'text-space-300/70 bg-space-700/30 border border-space-500/20 hover:bg-space-700/50 hover:text-space-200'
            )}
            style={selectedMetric === key ? {
              backgroundColor: METRIC_CONFIG[key].color + '30',
              borderColor: METRIC_CONFIG[key].color + '60',
              color: METRIC_CONFIG[key].color,
              borderWidth: '1px',
            } : {}}
          >
            <TrendingUp className="w-3.5 h-3.5" />
            {METRIC_CONFIG[key].label}
          </button>
        ))}
      </div>

      <div className="flex-1 min-h-0 relative">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id={currentMetric.gradientId} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={currentMetric.color} stopOpacity={0.45} />
                <stop offset="100%" stopColor={currentMetric.color} stopOpacity={0.02} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(129, 140, 248, 0.1)" vertical={false} />
            <XAxis
              dataKey="time"
              tick={{ fill: '#818cf8', fontSize: 10, fontFamily: 'JetBrains Mono, monospace' }}
              axisLine={{ stroke: 'rgba(129, 140, 248, 0.2)' }}
              tickLine={false}
              interval={Math.floor(chartData.length / 8)}
            />
            <YAxis
              tick={{ fill: '#818cf8', fontSize: 10, fontFamily: 'JetBrains Mono, monospace' }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(v) => `${v}`}
              width={45}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: 'rgba(10, 22, 40, 0.95)',
                border: `1px solid ${currentMetric.color}40`,
                borderRadius: '12px',
                color: '#e0e7ff',
                fontSize: '12px',
                boxShadow: `0 4px 20px ${currentMetric.color}20`,
              }}
              labelStyle={{ color: '#c7d2fe', fontWeight: 600, marginBottom: '6px', fontFamily: 'JetBrains Mono' }}
              itemStyle={{ color: currentMetric.color, fontWeight: 500 }}
              formatter={(value: number) => [`${value.toFixed(2)} ${currentMetric.unit}`, currentMetric.label]}
            />
            <Area
              type="monotone"
              dataKey={selectedMetric}
              stroke={currentMetric.color}
              strokeWidth={2.5}
              fill={`url(#${currentMetric.gradientId})`}
              dot={false}
              activeDot={{ r: 5, strokeWidth: 2, stroke: '#0a1628', fill: currentMetric.color }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="flex items-center justify-center gap-6 mt-4 pt-4 border-t border-space-500/20">
        <div className="flex items-center gap-2 text-xs text-space-300/60">
          <Layers className="w-4 h-4 text-ion-400" />
          <span>{chartData.length} 个采样点</span>
        </div>
        <div className="flex items-center gap-2 text-xs text-space-300/60">
          <span className="w-2 h-2 rounded-full bg-ion-400 animate-pulse" />
          <span>实时数据流</span>
        </div>
      </div>
    </div>
  );
}
