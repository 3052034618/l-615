import { useState } from 'react';
import { useAppStore } from '@/store/useStore';
import {
  Settings,
  Shield,
  Activity,
  Zap,
  Save,
  AlertTriangle,
  Sliders,
  Bell,
  Database,
  Server,
} from 'lucide-react';

export default function SystemSettings() {
  const thresholds = useAppStore((s) => s.thresholds);
  const updateThresholds = useAppStore((s) => s.updateThresholds);
  const currentUser = useAppStore((s) => s.currentUser);

  const [local, setLocal] = useState(thresholds);
  const [activeTab, setActiveTab] = useState('threshold');
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    updateThresholds(local);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const tabs = [
    { id: 'threshold', l: '预警阈值', icon: AlertTriangle },
    { id: 'notify', l: '通知设置', icon: Bell },
    { id: 'compute', l: '计算配置', icon: Server },
    { id: 'system', l: '系统信息', icon: Database },
  ];

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold text-white mb-1 flex items-center gap-3">
            <Settings className="w-7 h-7 text-space-400" />
            系统设置 <span className="text-gradient">System Settings</span>
          </h1>
          <p className="text-space-300/60 text-sm">平台阈值配置 · 通知 · 计算参数 · 系统信息</p>
        </div>
        <div className="flex items-center gap-2 text-xs font-mono text-space-400">
          <Server className="w-4 h-4" />
          v2.6.0 · 由 {currentUser.name} 配置
        </div>
      </div>

      <div className="flex items-center gap-2 p-1 glass-card w-fit">
        {tabs.map((t) => (
          <button
            key={t.id}
            onClick={() => setActiveTab(t.id)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2
              ${activeTab === t.id ? 'bg-gradient-to-r from-space-500 to-aurora-500 text-white shadow-glow' : 'text-space-300 hover:text-white'}`}
          >
            <t.icon className="w-4 h-4" />
            {t.l}
          </button>
        ))}
      </div>

      {activeTab === 'threshold' && (
        <div className="glass-card p-6 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-bold text-white flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-solar-400" />
              智能预警阈值配置
            </h2>
            <div className={`flex items-center gap-2 text-xs font-mono transition-all ${saved ? 'text-stable-400' : 'text-space-500'}`}>
              {saved && <>✓ 已保存</>}
            </div>
          </div>

          {[
            {
              key: 'electricFieldStormThreshold' as const,
              l: '电场风暴阈值',
              sub: '超过此值触发 L1 级电场预警',
              unit: 'mV/m',
              icon: Zap,
              min: 1,
              max: 10,
              step: 0.1,
            },
            {
              key: 'particleSettlingWarningLevel1' as const,
              l: '粒子沉降 L1 阈值',
              sub: '注意级沉降能量阈值',
              unit: 'TW',
              icon: Activity,
              min: 10,
              max: 300,
              step: 1,
            },
            {
              key: 'particleSettlingWarningLevel2' as const,
              l: '粒子沉降 L2 阈值',
              sub: '告警级沉降能量阈值',
              unit: 'TW',
              icon: Shield,
              min: 50,
              max: 500,
              step: 5,
            },
            {
              key: 'particleSettlingWarningLevel3' as const,
              l: '粒子沉降 L3 阈值',
              sub: '紧急级沉降能量阈值，自动触发首席通知',
              unit: 'TW',
              icon: AlertTriangle,
              min: 100,
              max: 1000,
              step: 10,
            },
            {
              key: 'predictionDeviationThreshold' as const,
              l: '预测偏差阈值',
              sub: '超过此偏差率暂停该事件相关模拟任务',
              unit: '%',
              icon: Sliders,
              min: 5,
              max: 50,
              step: 1,
            },
          ].map((item) => (
            <div key={item.key} className="grid md:grid-cols-12 gap-4 items-center p-4 rounded-xl bg-space-500/5 border border-space-500/10">
              <div className="md:col-span-1 flex justify-center">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-space-500/20 to-aurora-500/20 border border-space-500/20 flex items-center justify-center">
                  <item.icon className="w-5 h-5 text-ion-400" />
                </div>
              </div>
              <div className="md:col-span-4">
                <div className="font-medium text-white">{item.l}</div>
                <div className="text-xs text-space-400 mt-0.5">{item.sub}</div>
              </div>
              <div className="md:col-span-5">
                <input
                  type="range"
                  min={item.min}
                  max={item.max}
                  step={item.step}
                  value={local[item.key]}
                  onChange={(e) => setLocal({ ...local, [item.key]: Number(e.target.value) })}
                  className="w-full h-2 rounded-lg bg-space-700 accent-aurora-500"
                />
                <div className="flex justify-between text-[10px] font-mono text-space-500 mt-1">
                  <span>{item.min}</span>
                  <span>{(item.min + item.max) / 2}</span>
                  <span>{item.max}</span>
                </div>
              </div>
              <div className="md:col-span-2 text-right">
                <input
                  type="number"
                  min={item.min}
                  max={item.max}
                  step={item.step}
                  value={local[item.key]}
                  onChange={(e) => setLocal({ ...local, [item.key]: Number(e.target.value) })}
                  className="input-field text-center font-mono !py-2"
                />
                <div className="text-[10px] font-mono text-space-500 mt-1">{item.unit}</div>
              </div>
            </div>
          ))}

          <div className="flex justify-end pt-2">
            <button onClick={handleSave} className="btn-primary flex items-center gap-2">
              <Save className="w-4 h-4" />
              保存阈值配置
            </button>
          </div>
        </div>
      )}

      {activeTab === 'notify' && (
        <div className="glass-card p-6">
          <h2 className="font-display text-lg font-bold text-white mb-6 flex items-center gap-2">
            <Bell className="w-5 h-5 text-aurora-400" />
            通知推送设置
          </h2>
          <div className="space-y-3">
            {[
              { l: 'L1 级预警邮件通知', d: '电场、粒子沉降注意级事件', checked: true },
              { l: 'L2 级预警短信通知', d: '告警级事件即时推送到手机', checked: true },
              { l: 'L3 级预警首席科学家电话通知', d: '紧急级自动触发语音通知', checked: true },
              { l: '模拟任务完成通知', d: '单个模拟计算完成时推送', checked: true },
              { l: '审批流程通知', d: '待我审批的任务提醒', checked: true },
              { l: '周报月报汇总报告', d: '每周一 / 每月 1 号推送汇总', checked: false },
            ].map((n) => (
              <label
                key={n.l}
                className="flex items-start gap-4 p-4 rounded-xl bg-space-500/5 border border-space-500/10 hover:bg-space-500/10 transition-colors cursor-pointer"
              >
                <input
                  type="checkbox"
                  defaultChecked={n.checked}
                  className="mt-0.5 w-5 h-5 rounded-lg border-space-500/40 bg-space-700/60 text-aurora-500 focus:ring-aurora-500/30"
                />
                <div>
                  <div className="font-medium text-white">{n.l}</div>
                  <div className="text-xs text-space-400 mt-0.5">{n.d}</div>
                </div>
              </label>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'compute' && (
        <div className="glass-card p-6 space-y-6">
          <h2 className="font-display text-lg font-bold text-white flex items-center gap-2">
            <Server className="w-5 h-5 text-ion-400" />
            计算资源配置
          </h2>
          <div className="grid md:grid-cols-2 gap-5">
            {[
              { l: '计算节点数', v: '16 节点', d: 'GPU H100 集群' },
              { l: '最大并发任务', v: '8 个', d: '可根据资源调整' },
              { l: '单任务最大时长', v: '12 小时', d: '超时自动终止并告警' },
              { l: '网格最大顶点数', v: '10,000,000', d: '自适应网格最大限制' },
              { l: 'CFL 条件数', v: '≤ 0.95', d: '数值稳定性 Courant 条件' },
              { l: '默认时间步长', v: '0.5 s', d: '可自适应调整' },
            ].map((x) => (
              <div key={x.l} className="p-4 rounded-xl bg-space-500/5 border border-space-500/10">
                <div className="text-[10px] text-space-400 font-mono uppercase mb-1">{x.l}</div>
                <div className="font-display text-xl font-bold text-gradient">{x.v}</div>
                <div className="text-xs text-space-500 mt-1">{x.d}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'system' && (
        <div className="glass-card p-6">
          <h2 className="font-display text-lg font-bold text-white mb-6 flex items-center gap-2">
            <Database className="w-5 h-5 text-space-400" />
            系统信息
          </h2>
          <div className="grid md:grid-cols-2 gap-x-8 gap-y-3 font-mono text-sm">
            {[
              { l: '系统版本', v: 'MagnetoSphere Core v2.6.0' },
              { l: '构建时间', v: '2026-06-10T08:20:15Z' },
              { l: '数值框架', v: 'MHD + PIC 耦合求解器 v4.2' },
              { l: '数据库', v: 'PostgreSQL 17 + TimescaleDB' },
              { l: '缓存层', v: 'Redis Cluster 7.2' },
              { l: '运行环境', v: 'Kubernetes 1.30 · GPU H100' },
              { l: '当前用户', v: `${currentUser.name} (${currentUser.role})` },
              { l: '认证方式', v: 'JWT + RBAC 权限模型' },
            ].map((x) => (
              <div key={x.l} className="flex justify-between py-2 border-b border-space-500/10 last:border-b-0">
                <span className="text-space-400">{x.l}</span>
                <span className="text-space-100">{x.v}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
