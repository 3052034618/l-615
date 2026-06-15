import { useAppStore } from '@/store/useStore';
import {
  Sparkles,
  Target,
  Clock,
  TrendingUp,
  ChevronRight,
  FileSearch,
  Zap,
  Activity,
  Star,
  PlusCircle,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useState } from 'react';

export default function RecommendEngine() {
  const schemes = useAppStore((s) => s.recommendSchemes);
  const similarMatches = useAppStore((s) => s.similarMatches);
  const refreshRecommendations = useAppStore((s) => s.refreshRecommendations);
  const [selected, setSelected] = useState<string | null>(schemes[0]?.id ?? null);

  const selectedScheme = schemes.find((s) => s.id === selected);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold text-white mb-1 flex items-center gap-3">
            <Sparkles className="w-7 h-7 text-aurora-400 animate-pulse" />
            智能推荐引擎 <span className="text-gradient">AI Recommend Engine</span>
          </h1>
          <p className="text-space-300/60 text-sm">
            基于历史相似匹配的最优参数方案推荐 · {schemes.length} 个方案 · {similarMatches.length} 个历史匹配
          </p>
        </div>
        <button
          onClick={() => refreshRecommendations({ velocity: 450, density: 8, magneticFieldBx: 3, magneticFieldBy: 2, magneticFieldBz: -5 })}
          className="btn-secondary flex items-center gap-2"
        >
          <Zap className="w-4 h-4" />
          刷新推荐
        </button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { l: '方案总数', v: schemes.length, icon: Target, color: 'from-space-500 to-ion-500' },
          {
            l: '平均准确率',
            v: `${(schemes.reduce((s, x) => s + x.historicalAccuracy, 0) / (schemes.length || 1)).toFixed(1)}%`,
            icon: TrendingUp,
            color: 'from-stable-500 to-emerald-500',
          },
          {
            l: '平均耗时',
            v: `${Math.round(schemes.reduce((s, x) => s + x.averageComputeTimeMinutes, 0) / (schemes.length || 1))} 分`,
            icon: Clock,
            color: 'from-aurora-500 to-violet-500',
          },
          { l: '历史匹配', v: similarMatches.length, icon: FileSearch, color: 'from-solar-500 to-orange-500' },
        ].map((k) => (
          <div key={k.l} className="glass-card p-5 relative overflow-hidden">
            <div className={`absolute -top-12 -right-12 w-32 h-32 rounded-full bg-gradient-to-br ${k.color} opacity-10 blur-2xl`} />
            <div className="relative">
              <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${k.color} flex items-center justify-center shadow-glow mb-3`}>
                <k.icon className="w-5 h-5 text-white" />
              </div>
              <div className="kpi-value">{k.v}</div>
              <div className="kpi-label mt-1">{k.l}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-5 gap-6">
        <div className="lg:col-span-3 space-y-4">
          <h2 className="font-display font-bold text-white flex items-center gap-2 px-1">
            <Star className="w-5 h-5 text-solar-400" />
            推荐参数方案
          </h2>
          <div className="space-y-3">
            {schemes.map((sc, idx) => (
              <button
                key={sc.id}
                onClick={() => setSelected(sc.id)}
                className={`w-full glass-card p-5 text-left transition-all hover:-translate-y-0.5 relative overflow-hidden
                  ${selected === sc.id ? 'ring-2 ring-aurora-500/50 border-aurora-500/40' : ''}`}
              >
                {idx === 0 && (
                  <div className="absolute top-3 right-3 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-gradient-to-r from-solar-400 to-orange-500 text-white text-[10px] font-bold shadow-glow-solar">
                    <Star className="w-3 h-3" /> 推荐
                  </div>
                )}
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 mb-1">
                      <h3 className="font-display font-bold text-white text-lg">{sc.name}</h3>
                      <span className="text-[10px] font-mono text-space-500">{sc.id}</span>
                    </div>
                    <p className="text-sm text-space-300/70 mb-4">{sc.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {[
                        `V=${sc.parameterPreset.velocity}`,
                        `n=${sc.parameterPreset.density}`,
                        `Bz=${sc.parameterPreset.magneticFieldBz}`,
                        `Res=${sc.meshPreset.minResolutionKm}km`,
                      ].map((t) => (
                        <span
                          key={t}
                          className="px-2 py-1 rounded-lg bg-space-500/10 border border-space-500/15 text-xs font-mono text-ion-300"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="text-right flex-shrink-0 space-y-1">
                    <div>
                      <div className="text-[10px] text-space-400 font-mono uppercase">推荐分</div>
                      <div className="font-display text-2xl font-bold text-gradient">
                        {sc.recommendationScore.toFixed(1)}
                      </div>
                    </div>
                    <div>
                      <div className="text-[10px] text-space-400 font-mono uppercase">准确率</div>
                      <div className="font-mono text-stable-400 text-sm font-bold">
                        {sc.historicalAccuracy}%
                      </div>
                    </div>
                    <div>
                      <div className="text-[10px] text-space-400 font-mono uppercase">相似案例</div>
                      <div className="font-mono text-aurora-300 text-sm font-bold">{sc.similarCases}</div>
                    </div>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="lg:col-span-2 space-y-5">
          <div className="glass-card p-6">
            <h3 className="font-display font-bold text-white mb-4 flex items-center gap-2">
              <Zap className="w-5 h-5 text-ion-400" />
              方案详情
            </h3>
            {selectedScheme ? (
              <div className="space-y-5">
                <div>
                  <h4 className="font-semibold text-white mb-2">{selectedScheme.name}</h4>
                  <p className="text-sm text-space-300/70">{selectedScheme.description}</p>
                </div>

                <div>
                  <div className="text-[10px] text-space-400 font-mono uppercase mb-2">太阳风参数预设</div>
                  <div className="grid grid-cols-2 gap-2">
                    {[
                      { l: 'V 速度', v: `${selectedScheme.parameterPreset.velocity} km/s` },
                      { l: 'n 密度', v: `${selectedScheme.parameterPreset.density} n/cm³` },
                      { l: 'Bx', v: `${selectedScheme.parameterPreset.magneticFieldBx} nT` },
                      { l: 'By', v: `${selectedScheme.parameterPreset.magneticFieldBy} nT` },
                    ].map((x) => (
                      <div key={x.l} className="p-2.5 rounded-lg bg-space-500/5 border border-space-500/10">
                        <div className="text-[10px] text-space-500 font-mono">{x.l}</div>
                        <div className="font-mono text-white text-sm">{x.v}</div>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="text-[10px] text-space-400 font-mono uppercase mb-2">网格配置</div>
                  <div className="p-3 rounded-lg bg-space-500/5 border border-space-500/10">
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-space-400">最小分辨率</span>
                      <span className="font-mono text-white">{selectedScheme.meshPreset.minResolutionKm} km</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-space-400">最大加密层级</span>
                      <span className="font-mono text-white">L{selectedScheme.meshPreset.maxRefinementLevel}</span>
                    </div>
                    <div className="flex justify-between text-sm mt-1">
                      <span className="text-space-400">区域数</span>
                      <span className="font-mono text-white">{selectedScheme.meshPreset.refinementRegions.length}</span>
                    </div>
                  </div>
                </div>

                <div>
                  <div className="text-[10px] text-space-400 font-mono uppercase mb-2">性能指标</div>
                  <div className="space-y-2">
                    {[
                      { l: '历史准确率', v: selectedScheme.historicalAccuracy, pct: true },
                      { l: '平均计算时间', v: selectedScheme.averageComputeTimeMinutes, unit: ' min' },
                      { l: '推荐得分', v: selectedScheme.recommendationScore, pct: true },
                    ].map((x) => (
                      <div key={x.l}>
                        <div className="flex justify-between text-xs mb-1">
                          <span className="text-space-400">{x.l}</span>
                          <span className="font-mono text-ion-300">
                            {x.v}
                            {x.pct ? '%' : x.unit ?? ''}
                          </span>
                        </div>
                        <div className="progress-track h-1.5">
                          <div
                            className="progress-fill"
                            style={{ width: `${Math.min(x.v, 100)}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <Link
                  to="/tasks/new"
                  className="btn-primary w-full flex items-center justify-center gap-2"
                >
                  <PlusCircle className="w-4 h-4" />
                  应用此方案创建模拟
                </Link>
              </div>
            ) : (
              <div className="py-12 text-center text-space-400 text-sm">
                选择左侧方案查看详情
              </div>
            )}
          </div>

          <div className="glass-card p-6">
            <h3 className="font-display font-bold text-white mb-4 flex items-center gap-2">
              <Activity className="w-5 h-5 text-aurora-400" />
              历史相似匹配
            </h3>
            <div className="space-y-2">
              {similarMatches.map((m) => (
                <Link
                  key={m.taskId}
                  to={`/tasks/${m.taskId}`}
                  className="block p-3 rounded-xl bg-space-500/5 border border-space-500/10 hover:bg-space-500/10 transition-colors group"
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium text-white truncate">{m.taskName}</span>
                    <ChevronRight className="w-4 h-4 text-space-500 group-hover:text-ion-400 transition-colors flex-shrink-0" />
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-space-400 font-mono">{m.eventName}</span>
                    <span className="font-mono text-stable-400 font-bold">
                      {(m.similarityScore * 100).toFixed(0)}% 匹配
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
