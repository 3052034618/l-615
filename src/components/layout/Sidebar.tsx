import { NavLink } from 'react-router-dom';
import { useAppStore } from '@/store/useStore';
import { ROLE_LABELS } from '../../../shared/types';
import {
  Orbit,
  LayoutDashboard,
  ListTodo,
  PlusCircle,
  Activity,
  AlertTriangle,
  CheckSquare,
  BarChart3,
  FileText,
  Eye,
  Sparkles,
  Settings,
  Users,
  ChevronLeft,
  ChevronRight,
  LogOut,
} from 'lucide-react';
import type { ComponentType } from 'react';

interface NavItem {
  path: string;
  label: string;
  icon: ComponentType<{ className?: string }>;
  badge?: number;
}

interface NavGroup {
  label: string;
  items: NavItem[];
}

export default function Sidebar() {
  const collapsed = useAppStore((s) => s.sidebarCollapsed);
  const toggleSidebar = useAppStore((s) => s.toggleSidebar);
  const currentUser = useAppStore((s) => s.currentUser);
  const logout = useAppStore((s) => s.logout);
  const alerts = useAppStore((s) => s.alerts);
  const pendingApprovals = useAppStore((s) => s.pendingApprovalTasks);
  const deviations = useAppStore((s) => s.deviations);

  const pendingAlerts = alerts.filter((a) => a.status === 'pending_review').length;
  const pendingDeviations = deviations.filter((d) => d.exceededThreshold).length;

  const navGroups: NavGroup[] = [
    {
      label: '总览',
      items: [
        { path: '/', label: '指挥中心', icon: LayoutDashboard },
      ],
    },
    {
      label: '模拟任务',
      items: [
        { path: '/tasks', label: '任务列表', icon: ListTodo },
        { path: '/tasks/new', label: '新建模拟', icon: PlusCircle },
        { path: '/tasks/active/monitor', label: '实时监控', icon: Activity },
      ],
    },
    {
      label: '预警与审批',
      items: [
        { path: '/alerts', label: '预警中心', icon: AlertTriangle, badge: pendingAlerts },
        { path: '/approvals', label: '审批中心', icon: CheckSquare, badge: pendingApprovals.length },
        { path: '/approvals/deviation', label: '偏差处置', icon: BarChart3, badge: pendingDeviations },
      ],
    },
    {
      label: '报告与推荐',
      items: [
        { path: '/reports', label: '报告列表', icon: FileText },
        { path: '/recommend', label: '推荐引擎', icon: Sparkles },
      ],
    },
    {
      label: '系统管理',
      items: [
        { path: '/admin/settings', label: '系统设置', icon: Settings },
        { path: '/admin/users', label: '用户管理', icon: Users },
      ],
    },
  ];

  const getInitials = (name: string) =>
    name
      .split(/\s+/)
      .map((p) => p[0])
      .slice(0, 2)
      .join('')
      .toUpperCase();

  return (
    <aside
      className={`relative flex flex-col h-screen sticky top-0 transition-all duration-300 ease-in-out z-30
        ${collapsed ? 'w-20' : 'w-72'}`}
    >
      <div className="absolute inset-0 bg-glass-gradient backdrop-blur-2xl border-r border-space-500/20" />
      <div className="absolute inset-y-0 right-0 w-px bg-gradient-to-b from-transparent via-space-500/20 to-transparent" />

      <div className="relative z-10 flex flex-col h-full">
        <div className={`flex items-center gap-3 px-5 py-5 ${collapsed ? 'justify-center px-3' : ''}`}>
          <div className="relative flex-shrink-0">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-space-500 via-aurora-500 to-ion-500 flex items-center justify-center shadow-glow">
              <Orbit className="w-5 h-5 text-white" />
            </div>
            <div className="absolute -inset-0.5 rounded-xl bg-gradient-to-br from-space-500/30 via-aurora-500/30 to-ion-500/30 blur-md -z-10" />
          </div>
          {!collapsed && (
            <div className="flex-1 min-w-0">
              <h1 className="font-display text-lg font-black tracking-wider text-gradient truncate">
                MAGNETOSPHERE
              </h1>
              <p className="text-[10px] text-space-300/50 tracking-widest font-mono">
                SPACE WEATHER CORE
              </p>
            </div>
          )}
        </div>

        <div className={`px-4 ${collapsed ? 'px-2' : ''}`}>
          <button
            onClick={toggleSidebar}
            className="w-full flex items-center justify-center p-2 rounded-lg text-space-400 hover:text-space-200 hover:bg-space-500/10 transition-all group"
            title={collapsed ? '展开导航' : '折叠导航'}
          >
            {collapsed ? (
              <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            ) : (
              <>
                <span className="flex-1 text-xs text-space-400/70 font-mono mr-2">
                  COLLAPSE NAV
                </span>
                <ChevronLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
              </>
            )}
          </button>
        </div>

        <div className="divider my-4" />

        <nav className="flex-1 overflow-y-auto no-scrollbar px-3 pb-4 space-y-6">
          {navGroups.map((group) => (
            <div key={group.label}>
              {!collapsed && (
                <div className="px-3 mb-2">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-space-400/60">
                    {group.label}
                  </span>
                </div>
              )}
              <ul className="space-y-1">
                {group.items.map((item) => (
                  <li key={item.path}>
                    <NavLink
                      to={item.path}
                      end={item.path === '/'}
                      className={({ isActive }) =>
                        `relative flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 group
                        ${collapsed ? 'justify-center px-2' : ''}
                        ${isActive
                          ? 'bg-gradient-to-r from-space-500/20 via-aurora-500/15 to-ion-500/10 text-white border border-space-500/30 shadow-inner'
                          : 'text-space-300/80 hover:text-white hover:bg-space-500/10 border border-transparent'
                        }`
                      }
                    >
                      {({ isActive }) => (
                        <>
                          {isActive && (
                            <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 rounded-r-full bg-gradient-to-b from-space-400 via-aurora-400 to-ion-400 shadow-glow" />
                          )}
                          <item.icon
                            className={`w-5 h-5 flex-shrink-0 transition-colors
                              ${isActive ? 'text-ion-400' : 'text-space-400 group-hover:text-ion-300'}`}
                          />
                          {!collapsed && (
                            <>
                              <span className="flex-1 text-sm font-medium truncate">
                                {item.label}
                              </span>
                              {item.badge !== undefined && item.badge > 0 && (
                                <span
                                  className={`flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full text-[10px] font-bold
                                    ${item.badge >= 3
                                      ? 'bg-solar-500 text-white animate-pulse'
                                      : 'bg-aurora-500/80 text-white'
                                    }`}
                                >
                                  {item.badge > 99 ? '99+' : item.badge}
                                </span>
                              )}
                            </>
                          )}
                          {collapsed && item.badge !== undefined && item.badge > 0 && (
                            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-solar-500 animate-pulse" />
                          )}
                        </>
                      )}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        <div className="divider mt-auto" />

        <div className={`p-4 ${collapsed ? 'p-3' : ''}`}>
          <div
            className={`glass-card p-3 ${collapsed ? 'justify-center' : ''}
              flex items-center gap-3 hover:border-space-500/40 cursor-pointer transition-all`}
          >
            <div className="relative flex-shrink-0">
              {currentUser.avatar ? (
                <img
                  src={currentUser.avatar}
                  alt={currentUser.name}
                  className="w-9 h-9 rounded-xl object-cover border border-space-500/40"
                />
              ) : (
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-aurora-500 to-space-500 flex items-center justify-center text-white text-xs font-bold border border-space-500/40">
                  {getInitials(currentUser.name)}
                </div>
              )}
              <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-stable-400 border-2 border-space-800" />
            </div>

            {!collapsed && (
              <div className="flex-1 min-w-0">
                <div className="text-sm font-semibold text-white truncate">
                  {currentUser.name}
                </div>
                <div className="text-[11px] text-space-400 font-mono truncate">
                  {ROLE_LABELS[currentUser.role]}
                </div>
              </div>
            )}

            {!collapsed && (
              <button
                onClick={logout}
                className="p-1.5 rounded-lg text-space-400 hover:text-solar-400 hover:bg-solar-500/10 transition-colors"
                title="退出登录"
              >
                <LogOut className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>
    </aside>
  );
}
