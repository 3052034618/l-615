import { useState } from 'react';
import { useAppStore } from '@/store/useStore';
import {
  FileText,
  Search,
  Eye,
  Download,
  Calendar,
  User,
  FileSearch,
  Filter,
  ChevronRight,
} from 'lucide-react';
import { Link } from 'react-router-dom';

export default function ReportList() {
  const reports = useAppStore((s) => s.reports);
  const [search, setSearch] = useState('');

  const filtered = reports.filter(
    (r) =>
      !search ||
      r.taskName.toLowerCase().includes(search.toLowerCase()) ||
      r.eventName.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold text-white mb-1 flex items-center gap-3">
            <FileText className="w-7 h-7 text-aurora-400" />
            报告中心 <span className="text-gradient">Report Center</span>
          </h1>
          <p className="text-space-300/60 text-sm">
            磁层拓扑 · 电离层电位 · 粒子沉降 · 地磁预测 · 共 {reports.length} 份报告
          </p>
        </div>
      </div>

      <div className="glass-card p-5">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-space-400" />
            <input
              className="input-field pl-10"
              placeholder="搜索报告名称、事件..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-space-400" />
            <select className="input-field !w-auto !py-2">
              <option>全部类型</option>
              <option>磁层拓扑分析</option>
              <option>电离层电位</option>
              <option>地磁预测报告</option>
            </select>
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((r) => (
          <Link
            key={r.id}
            to={`/reports/${r.id}`}
            className="glass-card p-5 group hover:-translate-y-1 transition-all relative overflow-hidden"
          >
            <div className="absolute -top-20 -right-20 w-40 h-40 rounded-full bg-gradient-to-br from-aurora-500/10 to-ion-500/10 blur-2xl group-hover:opacity-80 transition-opacity" />
            <div className="relative">
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-aurora-500/20 to-ion-500/20 border border-space-500/20 flex items-center justify-center">
                  <FileText className="w-6 h-6 text-ion-400" />
                </div>
                <ChevronRight className="w-5 h-5 text-space-500 group-hover:text-ion-400 group-hover:translate-x-1 transition-all" />
              </div>

              <h3 className="font-display font-bold text-white text-lg mb-1 truncate group-hover:text-gradient transition-all">
                {r.taskName}
              </h3>
              <div className="text-xs font-mono text-space-400 mb-4 flex items-center gap-1">
                <FileSearch className="w-3.5 h-3.5" />
                {r.id}
              </div>

              <div className="space-y-2 mb-4">
                <div className="flex items-center gap-2 text-sm text-space-300">
                  <span className="px-2 py-0.5 rounded bg-space-500/10 border border-space-500/15 text-ion-300 text-xs">
                    {r.eventName}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-xs text-space-400">
                  <User className="w-3.5 h-3.5" />
                  {r.creatorName}
                </div>
                <div className="flex items-center gap-2 text-xs text-space-400">
                  <Calendar className="w-3.5 h-3.5" />
                  {new Date(r.generatedAt).toLocaleString('zh-CN')}
                </div>
              </div>

              <div className="divider mb-4" />

              <div className="flex items-center gap-2">
                <span className="btn-secondary !py-1.5 !px-3 text-xs flex items-center gap-1.5 pointer-events-none">
                  <Eye className="w-3 h-3" />
                  查看报告
                </span>
                <span className="ml-auto text-xs text-space-500 font-mono flex items-center gap-1">
                  <Download className="w-3 h-3" />
                  PDF
                </span>
              </div>
            </div>
          </Link>
        ))}
        {filtered.length === 0 && (
          <div className="md:col-span-2 lg:col-span-3 glass-card p-16 text-center">
            <FileText className="w-14 h-14 mx-auto mb-4 text-space-500 opacity-40" />
            <p className="text-space-400">暂无匹配的报告</p>
          </div>
        )}
      </div>
    </div>
  );
}
