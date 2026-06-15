import { useState } from 'react';
import { useAppStore } from '@/store/useStore';
import { ROLE_LABELS, ROLE_COLORS, UserRole } from '../../shared/types';
import {
  Users,
  Search,
  PlusCircle,
  Shield,
  Calendar,
  Mail,
  MoreHorizontal,
  UserPlus,
  Edit,
  Ban,
  Trash2,
} from 'lucide-react';

export default function UserManagement() {
  const users = useAppStore((s) => s.users);
  const currentUser = useAppStore((s) => s.currentUser);
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState<string>('all');
  const [menuOpen, setMenuOpen] = useState<string | null>(null);

  const filtered = users.filter((u) => {
    const matchSearch =
      !search ||
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase());
    const matchRole = roleFilter === 'all' || u.role === roleFilter;
    return matchSearch && matchRole;
  });

  const roleStats = (Object.keys(ROLE_LABELS) as UserRole[]).map((r) => ({
    role: r,
    count: users.filter((u) => u.role === r).length,
  }));

  const colorClass = (c: string) => {
    if (c === 'aurora') return 'bg-aurora-500/15 text-aurora-300 border-aurora-500/30';
    if (c === 'ion') return 'bg-ion-500/15 text-ion-300 border-ion-500/30';
    if (c === 'solar') return 'bg-solar-500/15 text-solar-400 border-solar-500/30';
    if (c === 'stable') return 'bg-stable-500/15 text-stable-300 border-stable-500/30';
    return 'bg-space-500/15 text-space-200 border-space-500/30';
  };

  const getInitials = (name: string) =>
    name
      .split(/\s+/)
      .map((p) => p[0])
      .slice(0, 2)
      .join('')
      .toUpperCase();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold text-white mb-1 flex items-center gap-3">
            <Users className="w-7 h-7 text-space-400" />
            用户管理 <span className="text-gradient">User Management</span>
          </h1>
          <p className="text-space-300/60 text-sm">
            平台用户权限与角色分配 · 共 {users.length} 位用户
          </p>
        </div>
        {currentUser.role === 'admin' && (
          <button className="btn-primary flex items-center gap-2">
            <UserPlus className="w-4 h-4" />
            新增用户
          </button>
        )}
      </div>

      <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
        {roleStats.map((s) => (
          <div
            key={s.role}
            onClick={() => setRoleFilter(roleFilter === s.role ? 'all' : s.role)}
            className={`glass-card p-4 cursor-pointer transition-all hover:-translate-y-0.5
              ${roleFilter === s.role ? 'ring-2 ring-aurora-500/50 border-aurora-500/40' : ''}`}
          >
            <div className={`w-9 h-9 rounded-lg mb-2 flex items-center justify-center ${colorClass(ROLE_COLORS[s.role])} border`}>
              <Shield className="w-4 h-4" />
            </div>
            <div className="font-display text-2xl font-bold text-gradient">{s.count}</div>
            <div className="text-[11px] text-space-400 font-mono mt-0.5">{ROLE_LABELS[s.role]}</div>
          </div>
        ))}
      </div>

      <div className="glass-card p-5">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-space-400" />
            <input
              className="input-field pl-10"
              placeholder="搜索用户名、邮箱..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="flex items-center gap-2">
            <select
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value)}
              className="input-field !w-auto !py-2"
            >
              <option value="all">全部角色</option>
              {(Object.entries(ROLE_LABELS) as [UserRole, string][]).map(([k, v]) => (
                <option key={k} value={k}>
                  {v}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="glass-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr>
                <th>用户</th>
                <th>角色</th>
                <th>邮箱</th>
                <th>账号创建</th>
                <th>最近登录</th>
                <th className="text-right">操作</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((u) => (
                <tr key={u.id} className="relative">
                  <td>
                    <div className="flex items-center gap-3">
                      <div className="relative">
                        {u.avatar ? (
                          <img src={u.avatar} alt={u.name} className="w-10 h-10 rounded-xl object-cover border border-space-500/40" />
                        ) : (
                          <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-white text-sm border border-space-500/40 ${colorClass(ROLE_COLORS[u.role])}`}>
                            {getInitials(u.name)}
                          </div>
                        )}
                        {u.id === currentUser.id && (
                          <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-stable-400 border-2 border-space-800" title="当前用户" />
                        )}
                      </div>
                      <div>
                        <div className="font-medium text-white">
                          {u.name}
                          {u.id === currentUser.id && (
                            <span className="ml-2 text-[10px] px-2 py-0.5 rounded-full bg-ion-500/15 text-ion-300 border border-ion-500/30">
                              我
                            </span>
                          )}
                        </div>
                        <div className="text-xs text-space-400 font-mono">{u.id}</div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <span className={`px-2.5 py-1 rounded-lg text-xs font-medium border ${colorClass(ROLE_COLORS[u.role])}`}>
                      <Shield className="w-3 h-3 inline mr-1.5" />
                      {ROLE_LABELS[u.role]}
                    </span>
                  </td>
                  <td>
                    <div className="flex items-center gap-2 text-space-200 text-sm">
                      <Mail className="w-3.5 h-3.5 text-space-400 flex-shrink-0" />
                      <span className="truncate">{u.email}</span>
                    </div>
                  </td>
                  <td>
                    <div className="flex items-center gap-2 text-space-300 text-sm">
                      <Calendar className="w-3.5 h-3.5 text-space-400 flex-shrink-0" />
                      {new Date(u.createdAt).toLocaleDateString('zh-CN')}
                    </div>
                  </td>
                  <td>
                    <div className="flex items-center gap-2 text-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-stable-400 animate-pulse flex-shrink-0" />
                      {u.lastLoginAt ? (
                        <span className="text-space-300">{new Date(u.lastLoginAt).toLocaleString('zh-CN')}</span>
                      ) : (
                        <span className="text-space-500">从未登录</span>
                      )}
                    </div>
                  </td>
                  <td className="text-right relative">
                    <button
                      onClick={() => setMenuOpen(menuOpen === u.id ? null : u.id)}
                      disabled={currentUser.role !== 'admin' && u.id !== currentUser.id}
                      className="p-2 rounded-lg text-space-400 hover:text-white hover:bg-space-500/10 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                      <MoreHorizontal className="w-4 h-4" />
                    </button>
                    {menuOpen === u.id && (
                      <div className="absolute right-4 top-full mt-1 glass-card py-1 w-40 text-left overflow-hidden z-10 animate-fade-in shadow-card-hover">
                        <button className="w-full flex items-center gap-2 px-3 py-2 text-sm text-space-200 hover:bg-space-500/10 hover:text-white transition-colors">
                          <Edit className="w-3.5 h-3.5" />
                          编辑资料
                        </button>
                        {currentUser.role === 'admin' && (
                          <>
                            <button className="w-full flex items-center gap-2 px-3 py-2 text-sm text-space-200 hover:bg-space-500/10 hover:text-white transition-colors">
                              <Shield className="w-3.5 h-3.5" />
                              修改角色
                            </button>
                            <button className="w-full flex items-center gap-2 px-3 py-2 text-sm text-solar-400 hover:bg-solar-500/10 transition-colors">
                              <Ban className="w-3.5 h-3.5" />
                              禁用账号
                            </button>
                            <div className="h-px bg-space-500/20 my-1" />
                            <button className="w-full flex items-center gap-2 px-3 py-2 text-sm text-red-400 hover:bg-red-500/10 transition-colors">
                              <Trash2 className="w-3.5 h-3.5" />
                              删除用户
                            </button>
                          </>
                        )}
                      </div>
                    )}
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={6} className="text-center py-16 text-space-400">
                    <Users className="w-12 h-12 mx-auto mb-3 opacity-40" />
                    <p>暂无匹配的用户</p>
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
