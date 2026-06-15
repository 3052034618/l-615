import { useState, useMemo } from 'react';
import { useAppStore } from '@/store/useStore';
import { ALERT_LEVEL_LABELS, ALERT_STATUS_LABELS } from '../../shared/types';
import {
  AlertTriangle,
  Search,
  Filter,
  CheckCircle,
  XCircle,
  Clock,
  Shield,
  Eye,
} from 'lucide-react';
import { Link } from 'react-router-dom';

export default function AlertCenter() {
  const alerts = useAppStore((s) => s.alerts);
  const reviewAlert = useAppStore((s) => s.reviewAlert);
  const currentUser = useAppStore((s) => s.currentUser);

  const [search, setSearch] = useState('');
  const [levelFilter, setLevelFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [comment, setComment] = useState('');

  const filtered = useMemo(() => {
    return alerts.filter((a) => {
      const matchSearch =
        !search || a.eventName.toLowerCase().includes(search.toLowerCase());
      const matchLevel = levelFilter === 'all' || a.level === levelFilter;
      const matchStatus = statusFilter === 'all' || a.status === statusFilter;
      return matchSearch && matchLevel && matchStatus;
    });
  }, [alerts, search, levelFilter, statusFilter]);

  const selected = alerts.find((a) => a.id === selectedId);

  const handleReview = (decision: 'approve' | 'reject') => {
    if (!selected) return;
    reviewAlert(selected.id, decision, comment || (decision === 'approve' ? '复核通过' : '复核驳回'));
    setSelectedId(null);
    setComment('');
  };

  const counts = {
    L1: alerts.filter((a) => a.level === 'L1').length,
    L2: alerts.filter((a) => a.level === 'L2').length,
    L3: alerts.filter((a) => a.level === 'L3').length,
    pending: alerts.filter((a) => a.status === 'pending_review').length,
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-bold text-white mb-1 flex items-center gap-3">
          <AlertTriangle className="w-7 h-7 text-solar-400" />
          预警中心 <span className="text-gradient">Alert Center</span>
        </h1>
        <p className="text-space-300/60 text-sm">
          三级分级预警体系 · 智能参数自校正 · 待复核 {counts.pending} 条
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { l: 'L1 注意级', v: counts.L1, badge: 'badge-l1' },
          { l: 'L2 告警级', v: counts.L2, badge: 'badge-l2' },
          { l: 'L3 紧急级', v: counts.L3, badge: 'badge-l3' },
          { l: '待复核', v: counts.pending, badge: 'badge-pending' },
        ].map((c) => (
          <div key={c.l} className="glass-card p-5">
            <div className="flex items-center justify-between mb-3">
              <span className={`${c.badge}`}>{c.l}</span>
            </div>
            <div className="kpi-value">{c.v}</div>
            <div className="kpi-label mt-1">预警总数</div>
          </div>
        ))}
      </div>

      <div className="glass-card p-5">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-space-400" />
            <input
              className="input-field pl-10"
              placeholder="搜索事件名称..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            <Filter className="w-4 h-4 text-space-400" />
            <select
              value={levelFilter}
              onChange={(e) => setLevelFilter(e.target.value)}
              className="input-field !w-auto !py-2"
            >
              <option value="all">全部级别</option>
              <option value="L1">L1 注意</option>
              <option value="L2">L2 告警</option>
              <option value="L3">L3 紧急</option>
            </select>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="input-field !w-auto !py-2"
            >
              <option value="all">全部状态</option>
              <option value="pending_review">待复核</option>
              <option value="review_approved">已通过</option>
              <option value="review_rejected">已驳回</option>
            </select>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-5 gap-6">
        <div className="lg:col-span-3 glass-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="data-table">
              <thead>
                <tr>
                  <th>级别</th>
                  <th>事件</th>
                  <th>任务</th>
                  <th>超阈值</th>
                  <th>状态</th>
                  <th>触发时间</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((a) => (
                  <tr
                    key={a.id}
                    className={`cursor-pointer transition-colors ${selectedId === a.id ? 'bg-space-500/15' : ''}`}
                    onClick={() => setSelectedId(a.id)}
                  >
                    <td>
                      <span className={`badge-${a.level} badge`}>
                        {ALERT_LEVEL_LABELS[a.level]}
                      </span>
                    </td>
                    <td className="font-medium text-white">{a.eventName}</td>
                    <td>
                      <Link to={`/tasks/${a.taskId}`} className="text-ion-400 hover:text-ion-300 font-mono text-xs">
                        {a.taskId}
                      </Link>
                    </td>
                    <td className="font-mono text-solar-300">
                      {(a.thresholdRatio * 100).toFixed(0)}%
                    </td>
                    <td>
                      <span
                        className={`badge ${
                          a.status === 'pending_review'
                            ? 'badge-pending'
                            : a.status === 'review_approved'
                            ? 'badge-completed'
                            : a.status === 'review_rejected'
                            ? 'badge-rolled_back'
                            : 'badge-meshing'
                        }`}
                      >
                        {ALERT_STATUS_LABELS[a.status]}
                      </span>
                    </td>
                    <td>
                      <div className="flex items-center gap-1.5 text-space-300 text-sm">
                        <Clock className="w-3.5 h-3.5 text-space-400" />
                        {new Date(a.triggeredAt).toLocaleString('zh-CN')}
                      </div>
                    </td>
                  </tr>
                ))}
                {filtered.length === 0 && (
                  <tr>
                    <td colSpan={6} className="text-center py-16 text-space-400">
                      <Shield className="w-12 h-12 mx-auto mb-3 opacity-40" />
                      <p>暂无匹配的预警记录</p>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        <div className="lg:col-span-2 space-y-4">
          {!selected ? (
            <div className="glass-card p-12 text-center">
              <Eye className="w-12 h-12 mx-auto mb-4 text-space-500 opacity-40" />
              <p className="text-space-400">点击左侧预警记录查看详情</p>
              <p className="text-xs text-space-500 mt-2">并执行复核操作</p>
            </div>
          ) : (
            <>
              <div className="glass-card p-6">
                <div className="flex items-center justify-between mb-5">
                  <span className={`badge-${selected.level} badge`}>
                    {ALERT_LEVEL_LABELS[selected.level]} · {selected.triggeredBy === 'electric_field' ? '电场' : selected.triggeredBy === 'particle_settling' ? '粒子沉降' : '双重触发'}
                  </span>
                  <span className={`badge ${selected.status === 'pending_review' ? 'badge-pending' : selected.status === 'review_approved' ? 'badge-completed' : 'badge-rolled_back'}`}>
                    {ALERT_STATUS_LABELS[selected.status]}
                  </span>
                </div>
                <h3 className="font-display text-xl font-bold text-white mb-2">{selected.eventName}</h3>
                <p className="text-xs text-space-400 font-mono mb-5">
                  {new Date(selected.triggeredAt).toLocaleString('zh-CN')} · 复核人: {selected.reviewerName ?? '未复核'}
                </p>

                <div className="grid grid-cols-2 gap-3 mb-5">
                  <div className="p-3 rounded-xl bg-solar-500/10 border border-solar-500/20">
                    <div className="text-[10px] text-space-400 font-mono uppercase mb-1">触发值</div>
                    <div className="font-mono text-solar-300 font-bold text-lg">{selected.triggerValue.toFixed(2)}</div>
                  </div>
                  <div className="p-3 rounded-xl bg-space-500/10 border border-space-500/20">
                    <div className="text-[10px] text-space-400 font-mono uppercase mb-1">阈值</div>
                    <div className="font-mono text-white text-lg">{selected.thresholdValue.toFixed(2)}</div>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-space-500/5 border border-space-500/10 text-xs">
                  <div className="text-space-400 mb-1 font-mono">复核备注:</div>
                  <div className="text-space-200">{selected.reviewComment ?? '暂无备注'}</div>
                </div>
              </div>

              {selected.status === 'pending_review' && (
                <div className="glass-card p-6">
                  <h4 className="font-semibold text-white mb-3">复核操作</h4>
                  <div className="mb-4">
                    <label className="input-label">复核说明</label>
                    <textarea
                      className="input-field min-h-[80px] resize-none"
                      placeholder="输入复核说明..."
                      value={comment}
                      onChange={(e) => setComment(e.target.value)}
                    />
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => handleReview('approve')}
                      className="btn-success flex-1 flex items-center justify-center gap-2 !py-2"
                    >
                      <CheckCircle className="w-4 h-4" />
                      复核通过
                    </button>
                    <button
                      onClick={() => handleReview('reject')}
                      className="btn-danger flex-1 flex items-center justify-center gap-2 !py-2"
                    >
                      <XCircle className="w-4 h-4" />
                      复核驳回
                    </button>
                  </div>
                  <p className="text-[10px] text-space-500 mt-3 font-mono text-center">
                    当前复核人: {currentUser.name}
                  </p>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
