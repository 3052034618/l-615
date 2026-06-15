import { Link, useNavigate } from 'react-router-dom';
import { useAppStore } from '@/store/useStore';
import { useState } from 'react';
import {
  PlusCircle,
  ArrowLeft,
  Sparkles,
  Rocket,
  Save,
} from 'lucide-react';

export default function NewSimulation() {
  const navigate = useNavigate();
  const createTask = useAppStore((s) => s.createTask);
  const currentUser = useAppStore((s) => s.currentUser);

  const [form, setForm] = useState({
    name: '',
    eventName: '',
    velocity: 450,
    density: 8,
    bx: 3,
    by: 2,
    bz: -5,
    minResolutionKm: 50,
    maxRefinementLevel: 4,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const task = createTask({
      name: form.name,
      eventName: form.eventName,
      solarWindParams: {
        velocity: form.velocity,
        density: form.density,
        magneticFieldBx: form.bx,
        magneticFieldBy: form.by,
        magneticFieldBz: form.bz,
      },
      meshConfig: {
        minResolutionKm: form.minResolutionKm,
        maxRefinementLevel: form.maxRefinementLevel,
        refinementRegions: [
          { name: '极尖区', latRange: [70, 90], lonRange: [-180, 180], priority: 1 },
        ],
      },
    });
    navigate(`/tasks/${task.id}`);
  };

  const field = (label: string, key: keyof typeof form, type: string = 'number') => (
    <div>
      <label className="input-label">{label}</label>
      <input
        type={type}
        className="input-field"
        value={form[key]}
        onChange={(e) =>
          setForm({ ...form, [key]: type === 'number' ? Number(e.target.value) : e.target.value })
        }
        required
      />
    </div>
  );

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div className="flex items-center gap-4">
        <Link
          to="/tasks"
          className="p-2.5 rounded-xl glass-card text-space-300 hover:text-white hover:border-space-500/40 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div>
          <h1 className="font-display text-3xl font-bold text-white mb-1">
            新建模拟 <span className="text-gradient">New Simulation</span>
          </h1>
          <p className="text-space-300/60 text-sm">配置太阳风参数与自适应网格，创建新的耦合模拟任务</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="glass-card p-6">
          <div className="flex items-center gap-2 mb-5">
            <Rocket className="w-5 h-5 text-ion-400" />
            <h2 className="font-display text-lg font-bold text-white">基本信息</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-5">
            {field('任务名称', 'name', 'text')}
            {field('空间事件名称', 'eventName', 'text')}
          </div>
          <div className="mt-4 p-3 rounded-xl bg-space-500/5 border border-space-500/10 text-xs text-space-400 font-mono">
            创建人: {currentUser.name} · {new Date().toISOString()}
          </div>
        </div>

        <div className="glass-card p-6">
          <div className="flex items-center gap-2 mb-5">
            <Sparkles className="w-5 h-5 text-aurora-400" />
            <h2 className="font-display text-lg font-bold text-white">太阳风参数 · Solar Wind</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-5">
            {field('速度 Velocity (km/s)', 'velocity')}
            {field('密度 Density (n/cm³)', 'density')}
            {field('磁场 Bx (nT)', 'bx')}
            {field('磁场 By (nT)', 'by')}
            {field('磁场 Bz (nT)', 'bz')}
          </div>
        </div>

        <div className="glass-card p-6">
          <div className="flex items-center gap-2 mb-5">
            <PlusCircle className="w-5 h-5 text-space-400" />
            <h2 className="font-display text-lg font-bold text-white">自适应网格配置</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-5">
            {field('最小分辨率 (km)', 'minResolutionKm')}
            {field('最大加密层级', 'maxRefinementLevel')}
          </div>
          <div className="mt-5 p-4 rounded-xl bg-space-500/5 border border-space-500/10">
            <div className="text-xs text-space-400 font-mono mb-2">默认加密区域：</div>
            <div className="flex flex-wrap gap-2">
              <span className="px-3 py-1 rounded-lg bg-space-500/10 border border-space-500/20 text-xs text-space-200">
                极尖区 [70°-90°N/S, ±180°] 优先级 1
              </span>
              <span className="px-3 py-1 rounded-lg bg-space-500/10 border border-space-500/20 text-xs text-space-200">
                等离子体片边界层 优先级 2
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-end gap-3">
          <Link to="/tasks" className="btn-secondary">
            取消
          </Link>
          <button type="submit" className="btn-primary flex items-center gap-2">
            <Save className="w-4 h-4" />
            创建并启动模拟
          </button>
        </div>
      </form>
    </div>
  );
}
