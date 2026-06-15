import { Link, useParams } from 'react-router-dom';
import { useAppStore } from '@/store/useStore';
import {
  ArrowLeft,
  FileText,
  Download,
  Share2,
  Calendar,
  User,
  Globe,
  Activity,
  Zap,
  TrendingUp,
  Orbit,
  Eye,
  Printer,
} from 'lucide-react';

export default function ReportViewer() {
  const { id } = useParams<{ id: string }>();
  const setCurrentReport = useAppStore((s) => s.setCurrentReport);
  setCurrentReport(id ?? null);
  const report = useAppStore((s) => s.currentReport);
  const reportMeta = useAppStore((s) => s.reports.find((r) => r.id === id));

  if (!report) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-space-400">
        <FileText className="w-16 h-16 mb-4 opacity-30" />
        <p className="mb-4">报告不存在或已被删除</p>
        <Link to="/reports" className="btn-secondary">
          返回报告列表
        </Link>
      </div>
    );
  }

  const sections = [
    {
      icon: Globe,
      title: '磁层拓扑结构',
      sub: 'Magnetosphere Topology',
      data: [
        { l: '磁力线簇数', v: report.sections.magnetosphereTopology.fieldLineData.length },
        { l: '磁层顶采样点', v: report.sections.magnetosphereTopology.magnetopauseShape.length },
      ],
    },
    {
      icon: Zap,
      title: '电离层电位分布',
      sub: 'Ionosphere Potential',
      data: [
        { l: '最大电位', v: `${report.sections.ionospherePotential.maxPotentialKV.toFixed(1)} kV` },
        { l: '最小电位', v: `${report.sections.ionospherePotential.minPotentialKV.toFixed(1)} kV` },
        { l: '纬度 bins', v: report.sections.ionospherePotential.latBins.length },
      ],
    },
    {
      icon: Activity,
      title: '粒子沉降分析',
      sub: 'Particle Settling',
      data: [
        { l: '总沉降能量', v: `${report.sections.particleSettling.totalFlux.toFixed(2)} TW` },
        { l: '纬度 bins', v: report.sections.particleSettling.latitudeBins.length },
        { l: '地方时 bins', v: report.sections.particleSettling.localTimeBins.length },
      ],
    },
    {
      icon: TrendingUp,
      title: '地磁活动预测',
      sub: 'Geomagnetic Prediction',
      data: [
        { l: 'Kp 预测点数', v: report.sections.geomagneticPrediction.kpPrediction.length },
        { l: 'Dst 预测点数', v: report.sections.geomagneticPrediction.dstPrediction.length },
        {
          l: '磁暴概率',
          v: `${(report.sections.geomagneticPrediction.stormProbability * 100).toFixed(0)}%`,
          highlight: report.sections.geomagneticPrediction.stormProbability > 0.5,
        },
      ],
    },
  ];

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      <div className="flex items-center gap-4 flex-wrap">
        <Link
          to="/reports"
          className="p-2.5 rounded-xl glass-card text-space-300 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div className="flex-1 min-w-0">
          <h1 className="font-display text-2xl font-bold text-white truncate">
            {reportMeta?.taskName ?? '模拟报告'}
          </h1>
          <div className="flex items-center gap-4 mt-1 flex-wrap text-xs text-space-400 font-mono">
            <span className="flex items-center gap-1">
              <FileText className="w-3.5 h-3.5" /> {report.id}
            </span>
            <span className="flex items-center gap-1">
              <Globe className="w-3.5 h-3.5" /> {report.eventName}
            </span>
            {reportMeta && (
              <>
                <span className="flex items-center gap-1">
                  <User className="w-3.5 h-3.5" /> {reportMeta.creatorName}
                </span>
                <span className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" />
                  {new Date(reportMeta.generatedAt).toLocaleString('zh-CN')}
                </span>
              </>
            )}
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button className="btn-secondary !py-2 flex items-center gap-2">
            <Printer className="w-4 h-4" />
            打印
          </button>
          <button className="btn-secondary !py-2 flex items-center gap-2">
            <Share2 className="w-4 h-4" />
            分享
          </button>
          <button className="btn-primary flex items-center gap-2">
            <Download className="w-4 h-4" />
            下载 PDF
          </button>
        </div>
      </div>

      <div className="glass-card p-8 relative overflow-hidden">
        <div className="absolute -top-32 right-0 w-64 h-64 rounded-full bg-gradient-to-br from-aurora-500/10 to-ion-500/10 blur-3xl" />
        <div className="relative">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-space-500 via-aurora-500 to-ion-500 flex items-center justify-center shadow-glow-aurora">
              <Orbit className="w-7 h-7 text-white" />
            </div>
            <div>
              <div className="text-xs font-mono text-space-400 uppercase tracking-widest">
                Magnetosphere Simulation Report
              </div>
              <h2 className="font-display text-3xl font-black text-gradient">
                磁层-电离层耦合模拟分析报告
              </h2>
            </div>
          </div>
          <p className="text-space-300/70 mt-3">
            本报告基于编号 {report.id} 的数值模拟结果，全面分析 {report.eventName} 事件期间
            磁层拓扑结构演化、电离层电位分布、粒子沉降能量及地磁活动预测。
          </p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {sections.map((s) => (
          <div key={s.title} className="glass-card p-6">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-space-500/20 to-aurora-500/20 border border-space-500/20 flex items-center justify-center">
                <s.icon className="w-5 h-5 text-ion-400" />
              </div>
              <div>
                <h3 className="font-display font-bold text-white">{s.title}</h3>
                <p className="text-[10px] text-space-500 font-mono uppercase tracking-wider">{s.sub}</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {s.data.map((d) => (
                <div
                  key={d.l}
                  className={`p-3 rounded-xl border transition-all
                    ${d.highlight
                      ? 'bg-solar-500/10 border-solar-500/30'
                      : 'bg-space-500/5 border-space-500/10'
                    }`}
                >
                  <div className="text-[10px] text-space-400 font-mono uppercase mb-1">{d.l}</div>
                  <div className={`font-display text-lg font-bold ${d.highlight ? 'text-solar-300' : 'text-white'}`}>
                    {d.v}
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 aspect-video rounded-xl bg-space-500/5 border border-space-500/15 flex items-center justify-center">
              <div className="text-center text-space-500">
                <Eye className="w-8 h-8 mx-auto mb-2 opacity-40" />
                <p className="text-xs font-mono">可视化图区</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="glass-card p-6">
        <h3 className="font-display font-bold text-white mb-4 flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-aurora-400" />
          地磁活动预测曲线 · Geomagnetic Prediction
        </h3>
        <div className="grid md:grid-cols-3 gap-4">
          {[
            { l: 'Kp 指数', data: report.sections.geomagneticPrediction.kpPrediction, unit: '' },
            { l: 'Dst 指数', data: report.sections.geomagneticPrediction.dstPrediction, unit: ' nT' },
            { l: 'AE 指数', data: report.sections.geomagneticPrediction.aePrediction, unit: ' nT' },
          ].map((g) => (
            <div key={g.l} className="p-4 rounded-xl bg-space-500/5 border border-space-500/10">
              <div className="text-xs text-space-400 font-mono mb-2">{g.l}</div>
              <div className="flex items-end gap-1 h-24 mb-2">
                {g.data.slice(-12).map((d, i) => {
                  const max = Math.max(...g.data.map((x) => Math.abs(x.value || 0)), 1);
                  const h = Math.max(4, (Math.abs(d.value) / max) * 100);
                  return (
                    <div
                      key={i}
                      className={`flex-1 rounded-t transition-all ${
                        i === g.data.slice(-12).length - 1
                          ? 'bg-gradient-to-t from-space-500 to-ion-400 shadow-glow'
                          : 'bg-gradient-to-t from-space-600 to-space-400/50'
                      }`}
                      style={{ height: `${h}%` }}
                      title={`${d.time}: ${d.value}${g.unit}`}
                    />
                  );
                })}
              </div>
              <div className="flex items-center justify-between font-mono text-xs">
                <span className="text-space-500">最新:</span>
                <span className="text-ion-300 font-bold">
                  {g.data[g.data.length - 1]?.value}
                  {g.unit}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
