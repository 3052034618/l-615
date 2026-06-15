import { create } from 'zustand';
import type {
  User,
  SimulationTask,
  TaskStatus,
  Alert,
  RealTimeMetrics,
  SimulationReport,
  DailyStats,
  RadarMetrics,
  RecommendScheme,
  SimilarSimulationMatch,
  EventDeviation,
  ApprovalRecord,
  ParameterAdjustmentLog,
  AlertTimelineItem,
  TaskLogEntry,
  ThresholdConfig,
  SolarWindParams,
  AdaptiveMeshConfig,
  StabilityReport,
} from '../../shared/types';
import {
  mockCurrentUser,
  mockTasks,
  mockAlerts,
  mockRealtimeMetrics,
  mockReport,
  mockReportList,
  mockTodayStats,
  mockRadarMetrics,
  mockRecommendSchemes,
  mockSimilarMatches,
  mockDeviations,
  mockApprovalRecords,
  mockAdjustmentLogs,
  mockAlertTimeline,
  mockTaskLogs,
  mockThresholds,
  mockStabilityReport,
  getMetricsHistory,
  mockUsers,
} from '../mock/data';

interface AppState {
  // Auth
  currentUser: User;
  isAuthenticated: boolean;
  users: User[];
  login: (email: string, _password: string) => boolean;
  logout: () => void;

  // Tasks
  tasks: SimulationTask[];
  selectedTaskId: string | null;
  activeMonitoringTaskId: string;
  setSelectedTask: (id: string | null) => void;
  setActiveMonitoringTask: (id: string) => void;
  createTask: (data: {
    name: string;
    eventName: string;
    solarWindParams: SolarWindParams;
    meshConfig: AdaptiveMeshConfig;
  }) => SimulationTask;
  retryTask: (taskId: string) => void;
  advanceTaskStatus: (taskId: string) => void;

  // Real-time metrics
  realtimeMetrics: Record<string, RealTimeMetrics[]>;
  appendMetrics: (taskId: string, metrics: RealTimeMetrics) => void;

  // Alerts
  alerts: Alert[];
  alertTimeline: AlertTimelineItem[];
  reviewAlert: (
    alertId: string,
    decision: 'approve' | 'reject',
    comment: string,
    adjustedParams?: SolarWindParams
  ) => void;

  // Adjustments
  adjustmentLogs: ParameterAdjustmentLog[];

  // Approval
  approvalRecords: ApprovalRecord[];
  pendingApprovalTasks: SimulationTask[];
  submitApproval: (
    taskId: string,
    level: 1 | 2,
    decision: 'approved' | 'rejected',
    comment: string
  ) => void;
  getStabilityReport: (taskId: string) => StabilityReport;

  // Deviations
  deviations: EventDeviation[];
  pauseEventTasks: (eventName: string) => void;
  resumeEventTasks: (eventName: string) => void;

  // Reports
  reports: {
    id: string;
    taskId: string;
    taskName: string;
    eventName: string;
    creatorName: string;
    generatedAt: string;
  }[];
  currentReport: SimulationReport | null;
  setCurrentReport: (id: string | null) => void;

  // Stats
  todayStats: DailyStats;
  radarMetrics: RadarMetrics;

  // Recommendations
  recommendSchemes: RecommendScheme[];
  similarMatches: SimilarSimulationMatch[];
  refreshRecommendations: (params: SolarWindParams) => void;

  // Thresholds
  thresholds: ThresholdConfig;
  updateThresholds: (t: Partial<ThresholdConfig>) => void;

  // Task logs
  getTaskLogs: (taskId: string) => TaskLogEntry[];

  // UI
  sidebarCollapsed: boolean;
  toggleSidebar: () => void;
}

export const useAppStore = create<AppState>((set, get) => ({
  // ============ Auth ============
  currentUser: mockCurrentUser,
  isAuthenticated: true,
  users: mockUsers,
  login: (email) => {
    const user = mockUsers.find((u) => u.email.toLowerCase() === email.toLowerCase());
    if (user) {
      set({ currentUser: user, isAuthenticated: true });
      return true;
    }
    return false;
  },
  logout: () => set({ isAuthenticated: false }),

  // ============ Tasks ============
  tasks: mockTasks,
  selectedTaskId: null,
  activeMonitoringTaskId: 'task_001',
  setSelectedTask: (id) => set({ selectedTaskId: id }),
  setActiveMonitoringTask: (id) => set({ activeMonitoringTaskId: id }),
  createTask: (data) => {
    const newTask: SimulationTask = {
      id: `task_${String(get().tasks.length + 1).padStart(3, '0')}`,
      name: data.name,
      eventName: data.eventName,
      creatorId: get().currentUser.id,
      creatorName: get().currentUser.name,
      status: 'pending',
      solarWindParams: data.solarWindParams,
      meshConfig: data.meshConfig,
      progress: 0,
      createdAt: new Date().toISOString(),
      retryCount: 0,
      approvalLevel1Status: 'pending',
      approvalLevel2Status: 'pending',
      pushedToOperations: false,
    };
    set((s) => ({ tasks: [newTask, ...s.tasks] }));
    return newTask;
  },
  retryTask: (taskId) =>
    set((s) => ({
      tasks: s.tasks.map((t) =>
        t.id === taskId
          ? { ...t, status: 'pending', progress: 0, retryCount: t.retryCount + 1, errorMessage: undefined }
          : t
      ),
    })),
  advanceTaskStatus: (taskId) =>
    set((s) => {
      const order: TaskStatus[] = [
        'pending',
        'meshing',
        'computing',
        'diagnosing',
        'analyzing',
        'completed',
      ];
      return {
        tasks: s.tasks.map((t) => {
          if (t.id !== taskId) return t;
          const idx = order.indexOf(t.status);
          if (idx === -1 || idx >= order.length - 1) return t;
          const next = order[idx + 1];
          return {
            ...t,
            status: next,
            progress: Math.min(100, t.progress + Math.round(100 / (order.length - 1))),
            startedAt: t.startedAt ?? new Date().toISOString(),
            completedAt: next === 'completed' ? new Date().toISOString() : t.completedAt,
          };
        }),
      };
    }),

  // ============ Real-time Metrics ============
  realtimeMetrics: {
    task_001: mockRealtimeMetrics,
    task_002: getMetricsHistory('task_002', 40),
    task_003: getMetricsHistory('task_003', 40),
    task_006: getMetricsHistory('task_006', 40),
  },
  appendMetrics: (taskId, metrics) =>
    set((s) => {
      const arr = s.realtimeMetrics[taskId] ?? [];
      const next = [...arr, metrics].slice(-60);
      return { realtimeMetrics: { ...s.realtimeMetrics, [taskId]: next } };
    }),

  // ============ Alerts ============
  alerts: mockAlerts,
  alertTimeline: mockAlertTimeline,
  reviewAlert: (alertId, decision, comment, adjustedParams) =>
    set((s) => {
      const user = s.currentUser;
      const alert = s.alerts.find((a) => a.id === alertId);
      if (!alert) return {};

      let newAdjustments = s.adjustmentLogs;
      if (decision === 'approve' && adjustedParams) {
        const log: ParameterAdjustmentLog = {
          id: `adj_${Date.now()}`,
          alertId,
          taskId: alert.taskId,
          beforeParams: s.tasks.find((t) => t.id === alert.taskId)?.solarWindParams ?? alert.evidenceMetrics?.[0]
            ? { velocity: 0, density: 0, magneticFieldBx: 0, magneticFieldBy: 0, magneticFieldBz: 0 }
            : { velocity: 0, density: 0, magneticFieldBx: 0, magneticFieldBy: 0, magneticFieldBz: 0 },
          afterParams: adjustedParams,
          reason: comment || '复核通过，参数自动调整',
          adjustedBy: user.id,
          adjustedByName: user.name,
          adjustedAt: new Date().toISOString(),
        };
        newAdjustments = [log, ...s.adjustmentLogs];
      }
      return {
        alerts: s.alerts.map((a) =>
          a.id === alertId
            ? {
                ...a,
                status: decision === 'approve' ? 'review_approved' : 'review_rejected',
                reviewerId: user.id,
                reviewerName: user.name,
                reviewComment: comment,
                reviewedAt: new Date().toISOString(),
                autoAdjusted: decision === 'approve' && !!adjustedParams,
                resimulated: decision === 'approve',
              }
            : a
        ),
        adjustmentLogs: newAdjustments,
      };
    }),

  // ============ Adjustments ============
  adjustmentLogs: mockAdjustmentLogs,

  // ============ Approval ============
  approvalRecords: mockApprovalRecords,
  pendingApprovalTasks: mockTasks.filter((t) => t.status === 'completed' && (t.approvalLevel1Status !== 'approved' || t.approvalLevel2Status !== 'approved')),
  submitApproval: (taskId, level, decision, comment) =>
    set((s) => {
      const user = s.currentUser;
      const record: ApprovalRecord = {
        id: `app_${Date.now()}`,
        taskId,
        level,
        approverId: user.id,
        approverName: user.name,
        decision,
        comment,
        createdAt: new Date().toISOString(),
      };
      const key = level === 1 ? 'approvalLevel1Status' : 'approvalLevel2Status';
      return {
        approvalRecords: [...s.approvalRecords, record],
        tasks: s.tasks.map((t) => {
          if (t.id !== taskId) return t;
          const updated = { ...t, [key]: decision } as SimulationTask;
          if (level === 2 && decision === 'approved') {
            updated.pushedToOperations = true;
          }
          return updated;
        }),
      };
    }),
  getStabilityReport: () => mockStabilityReport,

  // ============ Deviations ============
  deviations: mockDeviations,
  pauseEventTasks: (eventName) =>
    set((s) => ({
      deviations: s.deviations.map((d) =>
        d.eventName === eventName ? { ...d, tasksPaused: true, chiefNotifiedAt: new Date().toISOString() } : d
      ),
    })),
  resumeEventTasks: (eventName) =>
    set((s) => ({
      deviations: s.deviations.map((d) =>
        d.eventName === eventName ? { ...d, tasksPaused: false, exceededThreshold: false } : d
      ),
    })),

  // ============ Reports ============
  reports: mockReportList,
  currentReport: mockReport,
  setCurrentReport: (id) =>
    set({
      currentReport: id === null ? null : id === mockReport.id ? mockReport : mockReport,
    }),

  // ============ Stats ============
  todayStats: mockTodayStats,
  radarMetrics: mockRadarMetrics,

  // ============ Recommendations ============
  recommendSchemes: mockRecommendSchemes,
  similarMatches: mockSimilarMatches,
  refreshRecommendations: () => {
    set({});
  },

  // ============ Thresholds ============
  thresholds: mockThresholds,
  updateThresholds: (t) => set((s) => ({ thresholds: { ...s.thresholds, ...t } })),

  // ============ Task Logs ============
  getTaskLogs: (taskId) => mockTaskLogs[taskId] ?? [],

  // ============ UI ============
  sidebarCollapsed: false,
  toggleSidebar: () => set((s) => ({ sidebarCollapsed: !s.sidebarCollapsed })),
}));
