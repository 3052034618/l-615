import { useState } from 'react';
import { useAppStore } from '@/store/useStore';
import { TASK_STATUS_LABELS } from '../../shared/types';
import {
  CheckSquare,
  Eye,
  ShieldCheck,
  FileText,
  User,
  Clock,
  CheckCircle,
  XCircle,
  AlertTriangle,
  BarChart3,
  Link as LinkIcon,
} from 'lucide-react';
import { Link } from 'react-router-dom';

export default function ApprovalCenter() {
  const pendingTasks = useAppStore((s) => s.pendingApprovalTasks);
  const approvalRecords = useAppStore((s) => s.approvalRecords);
  const submitApproval = useAppStore((s) => s.submitApproval);
  const getStabilityReport = useAppStore((s) => s.getStabilityReport);
  const currentUser = useAppStore((s) => s.currentUser);

  const [selectedId, setSelectedId] = useState<string | null>(pendingTasks[0]?.id ?? null);
  const [level, setLevel] = useState<1 | 2>(1);
  const [comment, setComment] = useState('');
  const [tab, setTab] = useState<'pending' | 'history'>('pending');

  const selected = pendingTasks.find((t) => t.id === selectedId);
  const stability = selected ? getStabilityReport(selected.id) : null;

  const handleSubmit = (decision: 'approved' | 'rejected') => {
    if (!selected) return;
    submitApproval(selected.id, level, decision, comment || (decision === 'approved' ? '数据可信，审批通过' : '数据异常，审批驳回'));
    setSelectedId(pendingTasks.find((t) => t.id !== selected.id)?.id ?? null);
    setComment('');
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold text-white mb-1 flex items-center gap-3">
            <CheckSquare className="w-7 h-7 text-aurora-400" />
            审批中心 <span className="text-gradient">Approval Center</span>
          </h1>
          <p className="text-space-300/60 text-sm">
            L1 模型验证员 / L2 首席科学家 两级审批制度 · 待审批 {pendingTasks.length} 项
          </p>
        </div>
        <Link to="/approvals/deviation" className="btn-secondary flex items-center gap-2">
          <BarChart3 className="w-4 h-4" />
          偏差处置面板
        </Link>
      </div>

      <div className="flex items-center gap-2 p-1 glass-card w-fit">
        <button
          onClick={() => setTab('pending')}
          className={`px-5 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2
            ${tab === 'pending' ? 'bg-gradient-to-r from-space-500 to-aurora-500 text-white shadow-glow' : 'text-space-300 hover:text-white'}`}
        >
          <Clock className="w-4 h-4" />
          待审批 ({pendingTasks.length})
        </button>
        <button
          onClick={() => setTab('history')}
          className={`px-5 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2
            ${tab === 'history' ? 'bg-gradient-to-r from-space-500 to-aurora-500 text-white shadow-glow' : 'text-space-300 hover:text-white'}`}
        >
          <FileText className="w-4 h-4" />
          审批记录 ({approvalRecords.length})
        </button>
      </div>

      {tab === 'pending' ? (
        <div className="grid lg:grid-cols-5 gap-6">
          <div className="lg:col-span-2 space-y-3">
            {pendingTasks.length === 0 ? (
              <div className="glass-card p-16 text-center">
                <ShieldCheck className="w-12 h-12 mx-auto mb-3 text-stable-400 opacity-40" />
                <p className="text-space-400">暂无待审批任务</p>
                <p className="text-xs text-space-500 mt-1">所有模拟任务均已完成审批流程</p>
              </div>
            ) : (
              pendingTasks.map((t) => (
                <button
                  key={t.id}
                  onClick={() => setSelectedId(t.id)}
                  className={`w-full glass-card p-4 text-left transition-all hover:-translate-y-0.5
                    ${selectedId === t.id ? 'ring-2 ring-aurora-500/50 border-aurora-500/40' : ''}`}
                >
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div className="flex-1 min-w-0">
                      <div className="font-semibold text-white truncate">{t.name}</div>
                      <div className="text-xs text-space-400 font-mono mt-0.5">{t.id} · {t.eventName}</div>
                    </div>
                    <span className={`badge badge-${t.status}`}>{TASK_STATUS_LABELS[t.status]}</span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2 text-space-400">
                      <User className="w-3.5 h-3.5" />
                      {t.creatorName}
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-mono ${t.approvalLevel1Status !== 'approved' ? 'bg-solar-500/15 text-solar-400 border border-solar-500/30' : 'bg-stable-500/15 text-stable-400 border border-stable-500/30'}`}>
                        L1 {t.approvalLevel1Status === 'approved' ? '✓' : '○'}
                      </span>
                      <span className={`px-2 py-0.5 rounded text-[10px] font-mono ${t.approvalLevel2Status !== 'approved' ? 'bg-solar-500/15 text-solar-400 border border-solar-500/30' : 'bg-stable-500/15 text-stable-400 border border-stable-500/30'}`}>
                        L2 {t.approvalLevel2Status === 'approved' ? '✓' : '○'}
                      </span>
                    </div>
                  </div>
                </button>
              ))
            )}
          </div>

          <div className="lg:col-span-3 space-y-5">
            {!selected ? (
              <div className="glass-card p-16 text-center">
                <Eye className="w-12 h-12 mx-auto mb-3 text-space-500 opacity-40" />
                <p className="text-space-400">选择左侧任务查看详情</p>
              </div>
            ) : (
              <>
                <div className="glass-card p-6">
                  <div className="flex items-start justify-between mb-5">
                    <div>
                      <h3 className="font-display text-xl font-bold text-white mb-1">{selected.name}</h3>
                      <p className="text-xs text-space-400 font-mono">{selected.id} · 创建于 {new Date(selected.createdAt).toLocaleString('zh-CN')}</p>
                    </div>
                    <Link to={`/tasks/${selected.id}`} className="btn-secondary !py-2 flex items-center gap-2">
                      <LinkIcon className="w-4 h-4" />
                      详情
                    </Link>
                  </div>

                  <div className="grid md:grid-cols-3 gap-4">
                    {[
                      { l: '太阳风速度', v: `${selected.solarWindParams.velocity} km/s` },
                      { l: '粒子密度', v: `${selected.solarWindParams.density} n/cm³` },
                      { l: 'Bz 磁场', v: `${selected.solarWindParams.magneticFieldBz} nT` },
                      { l: '网格分辨率', v: `${selected.meshConfig.minResolutionKm} km` },
                      { l: '加密层级', v: `L${selected.meshConfig.maxRefinementLevel}` },
                      { l: '完成进度', v: `${selected.progress}%` },
                    ].map((x) => (
                      <div key={x.l} className="p-3 rounded-xl bg-space-500/5 border border-space-500/10">
                        <div className="text-[10px] text-space-400 font-mono uppercase mb-1">{x.l}</div>
                        <div className="font-mono text-white font-semibold">{x.v}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {stability && (
                  <div className="glass-card p-6">
                    <h4 className="font-display font-bold text-white mb-4 flex items-center gap-2">
                      <AlertTriangle className="w-5 h-5 text-ion-400" />
                      数值稳定性报告
                    </h4>
                    <div className="grid md:grid-cols-2 gap-4 mb-4">
                      <div className="p-4 rounded-xl bg-space-500/5 border border-space-500/10">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm text-space-300">Courant 数最大值</span>
                          <span className={`px-2 py-0.5 rounded text-[10px] font-mono ${stability.courantNumberAcceptable ? 'bg-stable-500/15 text-stable-400' : 'bg-solar-500/15 text-solar-400'}`}>
                            {stability.courantNumberAcceptable ? '合格' : '超限'}
                          </span>
                        </div>
                        <div className="font-display text-2xl font-bold text-gradient">{stability.courantNumberMax.toFixed(4)}</div>
                      </div>
                      <div className="p-4 rounded-xl bg-space-500/5 border border-space-500/10">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm text-space-300">残差收敛性</span>
                          <span className={`px-2 py-0.5 rounded text-[10px] font-mono ${stability.converged ? 'bg-stable-500/15 text-stable-400' : 'bg-solar-500/15 text-solar-400'}`}>
                            {stability.converged ? '已收敛' : '未收敛'}
                          </span>
                        </div>
                        <div className="font-display text-2xl font-bold text-gradient">
                          {stability.residualConvergence[stability.residualConvergence.length - 1]?.residual.toExponential(2) ?? '--'}
                        </div>
                      </div>
                    </div>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="p-3 rounded-xl bg-space-500/5 border border-space-500/10">
                        <div className="text-[10px] text-space-400 font-mono uppercase mb-1">质量守恒误差</div>
                        <div className="font-mono text-white font-semibold">{stability.massConservationError.toExponential(2)}</div>
                      </div>
                      <div className="p-3 rounded-xl bg-space-500/5 border border-space-500/10">
                        <div className="text-[10px] text-space-400 font-mono uppercase mb-1">能量守恒误差</div>
                        <div className="font-mono text-white font-semibold">{stability.energyConservationError.toExponential(2)}</div>
                      </div>
                    </div>
                    <div className={`mt-4 p-4 rounded-xl text-center font-semibold ${stability.overallStable ? 'bg-stable-500/10 border border-stable-500/30 text-stable-300' : 'bg-solar-500/10 border border-solar-500/30 text-solar-400'}`}>
                      {stability.overallStable ? '✓ 总体稳定性评估：数值结果可信' : '⚠ 总体稳定性评估：存在数值风险'}
                    </div>
                  </div>
                )}

                <div className="glass-card p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="font-semibold text-white">执行审批操作</h4>
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => setLevel(1)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all
                          ${level === 1 ? 'bg-space-500 text-white' : 'bg-space-500/10 text-space-300 hover:bg-space-500/20'}`}
                      >
                        L1 审批
                      </button>
                      <button
                        onClick={() => setLevel(2)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all
                          ${level === 2 ? 'bg-aurora-500 text-white' : 'bg-space-500/10 text-space-300 hover:bg-space-500/20'}`}
                      >
                        L2 终审
                      </button>
                    </div>
                  </div>
                  <div className="mb-4">
                    <label className="input-label">审批意见</label>
                    <textarea
                      className="input-field min-h-[80px] resize-none"
                      placeholder="输入审批意见..."
                      value={comment}
                      onChange={(e) => setComment(e.target.value)}
                    />
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => handleSubmit('approved')}
                      className="btn-success flex-1 flex items-center justify-center gap-2"
                    >
                      <CheckCircle className="w-4 h-4" />
                      审批通过
                    </button>
                    <button
                      onClick={() => handleSubmit('rejected')}
                      className="btn-danger flex-1 flex items-center justify-center gap-2"
                    >
                      <XCircle className="w-4 h-4" />
                      审批驳回
                    </button>
                  </div>
                  <p className="text-[10px] text-space-500 mt-3 font-mono text-center">
                    审批人: {currentUser.name} · {new Date().toISOString()}
                  </p>
                </div>
              </>
            )}
          </div>
        </div>
      ) : (
        <div className="glass-card overflow-hidden">
          <table className="data-table">
            <thead>
              <tr>
                <th>任务</th>
                <th>级别</th>
                <th>审批人</th>
                <th>结论</th>
                <th>意见</th>
                <th>时间</th>
              </tr>
            </thead>
            <tbody>
              {approvalRecords.map((r) => (
                <tr key={r.id}>
                  <td>
                    <Link to={`/tasks/${r.taskId}`} className="text-ion-400 hover:text-ion-300 font-mono">
                      {r.taskId}
                    </Link>
                  </td>
                  <td>
                    <span className={`badge ${r.level === 1 ? 'badge-pending' : 'badge-l2'}`}>
                      L{r.level} {r.level === 1 ? '模型验证' : '首席终审'}
                    </span>
                  </td>
                  <td className="text-space-200">{r.approverName}</td>
                  <td>
                    <span className={`badge ${r.decision === 'approved' ? 'badge-completed' : 'badge-rolled_back'}`}>
                      {r.decision === 'approved' ? '通过' : '驳回'}
                    </span>
                  </td>
                  <td className="text-space-300 max-w-xs truncate">{r.comment ?? '—'}</td>
                  <td className="text-xs text-space-400 font-mono">
                    {new Date(r.createdAt).toLocaleString('zh-CN')}
                  </td>
                </tr>
              ))}
              {approvalRecords.length === 0 && (
                <tr>
                  <td colSpan={6} className="text-center py-16 text-space-400">
                    <FileText className="w-12 h-12 mx-auto mb-3 opacity-40" />
                    暂无审批记录
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
