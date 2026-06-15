import { Link } from 'react-router-dom';
import { useAppStore } from '@/store/useStore';
import { TASK_STATUS_LABELS } from '../../shared/types';
import {
  ListTodo,
  PlusCircle,
  Search,
  Filter,
  Eye,
  Activity,
  Clock,
  ChevronRight,
} from 'lucide-react';
import { useState, useMemo } from 'react';

export default function TaskList() {
  const tasks = useAppStore((s) => s.tasks);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  const filtered = useMemo(() => {
    return tasks.filter((t) => {
      const matchSearch =
        !search ||
        t.name.toLowerCase().includes(search.toLowerCase()) ||
        t.eventName.toLowerCase().includes(search.toLowerCase());
      const matchStatus = statusFilter === 'all' || t.status === statusFilter;
      return matchSearch && matchStatus;
    });
  }, [tasks, search, statusFilter]);

  const statuses = ['all', 'pending', 'meshing', 'computing', 'diagnosing', 'analyzing', 'completed'];

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold text-white mb-1">
            模拟任务 <span className="text-gradient">Task List</span>
          </h1>
          <p className="text-space-300/60 text-sm">共 {tasks.length} 个模拟任务记录</p>
        </div>
        <Link to="/tasks/new" className="btn-primary flex items-center gap-2 self-start md:self-auto">
          <PlusCircle className="w-4 h-4" />
          新建模拟任务
        </Link>
      </div>

      <div className="glass-card p-5">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-space-400" />
            <input
              className="input-field pl-10"
              placeholder="搜索任务名称、事件名称..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            <Filter className="w-4 h-4 text-space-400" />
            {statuses.map((s) => (
              <button
                key={s}
                onClick={() => setStatusFilter(s)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all
                  ${statusFilter === s
                    ? 'bg-gradient-to-r from-space-500 to-aurora-500 text-white shadow-glow'
                    : 'bg-space-500/10 text-space-300 hover:bg-space-500/20 border border-space-500/20'
                  }`}
              >
                {s === 'all' ? '全部' : TASK_STATUS_LABELS[s as keyof typeof TASK_STATUS_LABELS]}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="glass-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr>
                <th>任务信息</th>
                <th>事件</th>
                <th>创建人</th>
                <th>状态</th>
                <th>进度</th>
                <th>创建时间</th>
                <th className="text-right">操作</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((t) => (
                <tr key={t.id}>
                  <td>
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-lg bg-space-500/15 border border-space-500/20 flex items-center justify-center">
                        <Activity className="w-4 h-4 text-ion-400" />
                      </div>
                      <div>
                        <div className="font-medium text-white">{t.name}</div>
                        <div className="text-xs text-space-400 font-mono">{t.id}</div>
                      </div>
                    </div>
                  </td>
                  <td className="text-space-200">{t.eventName}</td>
                  <td className="text-space-200">{t.creatorName}</td>
                  <td>
                    <span className={`badge badge-${t.status}`}>
                      {TASK_STATUS_LABELS[t.status]}
                    </span>
                  </td>
                  <td>
                    <div className="flex items-center gap-2">
                      <div className="w-24 progress-track">
                        <div className="progress-fill" style={{ width: `${t.progress}%` }} />
                      </div>
                      <span className="text-xs font-mono text-space-300 w-10">{t.progress}%</span>
                    </div>
                  </td>
                  <td>
                    <div className="flex items-center gap-1.5 text-space-300 text-sm">
                      <Clock className="w-3.5 h-3.5 text-space-400" />
                      {new Date(t.createdAt).toLocaleDateString('zh-CN')}
                    </div>
                  </td>
                  <td className="text-right">
                    <div className="flex items-center justify-end gap-1">
                      <Link
                        to={`/tasks/${t.id}`}
                        className="p-2 rounded-lg text-space-400 hover:text-ion-400 hover:bg-ion-500/10 transition-colors"
                        title="查看详情"
                      >
                        <Eye className="w-4 h-4" />
                      </Link>
                      <Link
                        to={`/tasks/${t.id}/monitor`}
                        className="p-2 rounded-lg text-space-400 hover:text-aurora-400 hover:bg-aurora-500/10 transition-colors"
                        title="实时监控"
                      >
                        <Activity className="w-4 h-4" />
                      </Link>
                      <ChevronRight className="w-4 h-4 text-space-500" />
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={7} className="text-center py-12 text-space-400">
                    <ListTodo className="w-12 h-12 mx-auto mb-3 opacity-40" />
                    <p>暂无匹配的任务记录</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
