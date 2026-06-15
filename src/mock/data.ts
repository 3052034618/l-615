import type {
  User,
  SimulationTask,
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
  StabilityReport,
} from '../../shared/types';

// ==================== Mock Users ====================
export const mockUsers: User[] = [
  {
    id: 'u_chief',
    email: 'chief@space-lab.cn',
    name: '张首席',
    role: 'chief',
    createdAt: '2026-01-01T00:00:00Z',
    lastLoginAt: '2026-06-15T08:30:00Z',
  },
  {
    id: 'u_phys1',
    email: 'phys1@space-lab.cn',
    name: '李研究员',
    role: 'physicist',
    createdAt: '2026-01-15T00:00:00Z',
    lastLoginAt: '2026-06-15T09:12:00Z',
  },
  {
    id: 'u_phys2',
    email: 'phys2@space-lab.cn',
    name: '陈博士',
    role: 'physicist',
    createdAt: '2026-02-01T00:00:00Z',
    lastLoginAt: '2026-06-14T22:45:00Z',
  },
  {
    id: 'u_valid1',
    email: 'valid1@space-lab.cn',
    name: '王验证',
    role: 'validator',
    createdAt: '2026-01-20T00:00:00Z',
    lastLoginAt: '2026-06-15T07:55:00Z',
  },
  {
    id: 'u_analy1',
    email: 'analy1@space-lab.cn',
    name: '赵分析',
    role: 'analyst',
    createdAt: '2026-01-25T00:00:00Z',
    lastLoginAt: '2026-06-15T08:10:00Z',
  },
  {
    id: 'u_op1',
    email: 'ops1@space-lab.cn',
    name: '孙保障',
    role: 'operator',
    createdAt: '2026-02-10T00:00:00Z',
    lastLoginAt: '2026-06-15T09:05:00Z',
  },
];

export const mockCurrentUser: User = mockUsers[1]; // 李研究员登录

// ==================== Mock Simulation Tasks ====================
const baseTime = new Date('2026-06-15T08:00:00Z').getTime();

export const mockTasks: SimulationTask[] = [
  {
    id: 'task_001',
    name: 'CME事件-2026-06-15-主震',
    eventName: 'CME-2026-06A',
    creatorId: 'u_phys1',
    creatorName: '李研究员',
    status: 'computing',
    progress: 67,
    currentStage: 'MHD迭代步 #2847 / 共 #4200',
    estimatedRemainingMinutes: 23,
    solarWindParams: { velocity: 720, density: 38, magneticFieldBx: 2.1, magneticFieldBy: -8.4, magneticFieldBz: -12.8 },
    meshConfig: {
      minResolutionKm: 250,
      maxRefinementLevel: 5,
      refinementRegions: [
        { name: '极冠区', latRange: [60, 90], lonRange: [-180, 180], priority: 1 },
        { name: '磁层顶', latRange: [-30, 30], lonRange: [-15, 15], priority: 1 },
      ],
    },
    ionosphereProfile: {
      fileId: 'prof_123',
      fileName: 'ion_profile_2026_06_15.nc',
      fileSize: 4582913,
      format: 'netcdf',
      altitudeRangeKm: [80, 1000],
      uploadedAt: new Date(baseTime - 15 * 60 * 1000).toISOString(),
    },
    createdAt: new Date(baseTime).toISOString(),
    startedAt: new Date(baseTime + 2 * 60 * 1000).toISOString(),
    retryCount: 0,
    approvalLevel1Status: 'pending',
    approvalLevel2Status: 'pending',
    pushedToOperations: false,
  },
  {
    id: 'task_002',
    name: 'CME事件-2026-06-15-前震',
    eventName: 'CME-2026-06A',
    creatorId: 'u_phys1',
    creatorName: '李研究员',
    status: 'completed',
    progress: 100,
    solarWindParams: { velocity: 650, density: 28, magneticFieldBx: 1.8, magneticFieldBy: -5.2, magneticFieldBz: -8.6 },
    meshConfig: {
      minResolutionKm: 300,
      maxRefinementLevel: 4,
      refinementRegions: [{ name: '全球', latRange: [-90, 90], lonRange: [-180, 180], priority: 0 }],
    },
    createdAt: new Date(baseTime - 4 * 3600 * 1000).toISOString(),
    startedAt: new Date(baseTime - 4 * 3600 * 1000 + 120000).toISOString(),
    completedAt: new Date(baseTime - 2 * 3600 * 1000).toISOString(),
    retryCount: 0,
    approvalLevel1Status: 'approved',
    approvalLevel2Status: 'approved',
    pushedToOperations: true,
  },
  {
    id: 'task_003',
    name: 'HSS高速流-地磁扰动分析',
    eventName: 'HSS-2026-06B',
    creatorId: 'u_phys2',
    creatorName: '陈博士',
    status: 'diagnosing',
    progress: 88,
    currentStage: '电场特征模式提取',
    estimatedRemainingMinutes: 8,
    solarWindParams: { velocity: 580, density: 12, magneticFieldBx: -0.5, magneticFieldBy: 3.2, magneticFieldBz: -3.5 },
    meshConfig: {
      minResolutionKm: 400,
      maxRefinementLevel: 4,
      refinementRegions: [{ name: '极光卵', latRange: [60, 80], lonRange: [-180, 180], priority: 1 }],
    },
    createdAt: new Date(baseTime - 3 * 3600 * 1000).toISOString(),
    startedAt: new Date(baseTime - 3 * 3600 * 1000 + 120000).toISOString(),
    retryCount: 1,
    approvalLevel1Status: 'pending',
    approvalLevel2Status: 'pending',
    pushedToOperations: false,
  },
  {
    id: 'task_004',
    name: '亚暴事件-子夜扇区分析',
    eventName: 'SUBSTORM-06C',
    creatorId: 'u_phys1',
    creatorName: '李研究员',
    status: 'meshing',
    progress: 22,
    currentStage: '自适应网格加密层 #3',
    estimatedRemainingMinutes: 45,
    solarWindParams: { velocity: 490, density: 18, magneticFieldBx: 1.2, magneticFieldBy: 6.8, magneticFieldBz: -5.8 },
    meshConfig: {
      minResolutionKm: 200,
      maxRefinementLevel: 6,
      refinementRegions: [
        { name: '磁尾', latRange: [-20, 20], lonRange: [150, 210], priority: 2 },
      ],
    },
    createdAt: new Date(baseTime - 45 * 60 * 1000).toISOString(),
    startedAt: new Date(baseTime - 42 * 60 * 1000).toISOString(),
    retryCount: 0,
    approvalLevel1Status: 'pending',
    approvalLevel2Status: 'pending',
    pushedToOperations: false,
  },
  {
    id: 'task_005',
    name: '宁静日-背景场校准',
    eventName: 'QUIET-BASELINE',
    creatorId: 'u_phys2',
    creatorName: '陈博士',
    status: 'pending',
    progress: 0,
    solarWindParams: { velocity: 380, density: 6, magneticFieldBx: 0.3, magneticFieldBy: 1.2, magneticFieldBz: 0.8 },
    meshConfig: {
      minResolutionKm: 500,
      maxRefinementLevel: 3,
      refinementRegions: [],
    },
    createdAt: new Date(baseTime - 10 * 60 * 1000).toISOString(),
    retryCount: 0,
    approvalLevel1Status: 'pending',
    approvalLevel2Status: 'pending',
    pushedToOperations: false,
  },
  {
    id: 'task_006',
    name: '太阳风转动结构-持续分析',
    eventName: 'SIR-2026-06D',
    creatorId: 'u_phys1',
    creatorName: '李研究员',
    status: 'analyzing',
    progress: 95,
    currentStage: '粒子沉降谱反演',
    estimatedRemainingMinutes: 3,
    solarWindParams: { velocity: 550, density: 22, magneticFieldBx: -1.5, magneticFieldBy: -4.0, magneticFieldBz: -6.2 },
    meshConfig: {
      minResolutionKm: 300,
      maxRefinementLevel: 4,
      refinementRegions: [{ name: '极区', latRange: [50, 90], lonRange: [-180, 180], priority: 1 }],
    },
    createdAt: new Date(baseTime - 6 * 3600 * 1000).toISOString(),
    startedAt: new Date(baseTime - 5.5 * 3600 * 1000).toISOString(),
    retryCount: 0,
    approvalLevel1Status: 'pending',
    approvalLevel2Status: 'pending',
    pushedToOperations: false,
  },
  {
    id: 'task_007',
    name: '地磁暴主相-验证重算',
    eventName: 'CME-2026-06A',
    creatorId: 'u_phys1',
    creatorName: '李研究员',
    status: 'rolled_back',
    progress: 54,
    errorMessage: '数值发散：Courant数在磁尾区域超限(CFL=1.82)，建议加密网格或降低时间步长',
    solarWindParams: { velocity: 800, density: 45, magneticFieldBx: 3.2, magneticFieldBy: -10.5, magneticFieldBz: -18.2 },
    meshConfig: {
      minResolutionKm: 500,
      maxRefinementLevel: 3,
      refinementRegions: [],
    },
    createdAt: new Date(baseTime - 8 * 3600 * 1000).toISOString(),
    startedAt: new Date(baseTime - 7.5 * 3600 * 1000).toISOString(),
    retryCount: 2,
    approvalLevel1Status: 'pending',
    approvalLevel2Status: 'pending',
    pushedToOperations: false,
  },
];

// ==================== Mock Real-Time Metrics ====================
function genMetrics(taskId: string, offsetMin: number, stormIntensity: number): RealTimeMetrics {
  const t = new Date(baseTime - offsetMin * 60 * 1000);
  const base = 5.0 + stormIntensity * 3.5;
  return {
    taskId,
    timestamp: t.toISOString(),
    magnetopausePositionRe: 10.5 - stormIntensity * 2.2 + Math.sin(offsetMin / 10) * 0.3,
    crossPolarCapPotentialKV: 80 + stormIntensity * 90 + Math.cos(offsetMin / 7) * 12,
    jouleHeatingRateGW: 200 + stormIntensity * 600 + Math.sin(offsetMin / 5) * 45,
    particleSettlingEnergyTW: 8 + stormIntensity * 30 + Math.cos(offsetMin / 8) * 5,
    electricFieldStrengthMvPerM: base + Math.sin(offsetMin / 4) * 1.2 + stormIntensity * 2.5,
    geomagneticActivityIndex: {
      Kp: 3 + stormIntensity * 4.5,
      Dst: -10 * stormIntensity * 12 - Math.cos(offsetMin / 15) * 15,
      AE: 100 + stormIntensity * 800 + Math.sin(offsetMin / 6) * 80,
    },
  };
}

export const mockRealtimeMetrics: RealTimeMetrics[] = Array.from({ length: 40 }, (_, i) =>
  genMetrics('task_001', i, 0.85)
).reverse();

export const getMetricsHistory = (taskId: string, count = 40): RealTimeMetrics[] => {
  const stormMap: Record<string, number> = {
    task_001: 0.85,
    task_003: 0.45,
    task_006: 0.55,
    task_002: 0.65,
  };
  return Array.from({ length: count }, (_, i) =>
    genMetrics(taskId, i, stormMap[taskId] ?? 0.3)
  ).reverse();
};

// ==================== Mock Alerts ====================
export const mockAlerts: Alert[] = [
  {
    id: 'alert_001',
    taskId: 'task_001',
    eventName: 'CME-2026-06A',
    level: 'L3',
    triggeredBy: 'both',
    triggerValue: 12.85,
    thresholdValue: 5.0,
    thresholdRatio: 2.57,
    triggeredAt: new Date(baseTime + 35 * 60 * 1000).toISOString(),
    status: 'pending_review',
    autoAdjusted: false,
    resimulated: false,
    evidenceMetrics: Array.from({ length: 6 }, (_, i) => ({
      timestamp: new Date(baseTime + (30 + i) * 60 * 1000).toISOString(),
      magnetopauseRe: 8.3 - i * 0.1,
      eField: 8.2 + i * 0.9,
      settling: 28.5 + i * 3.1,
    })),
  },
  {
    id: 'alert_002',
    taskId: 'task_003',
    eventName: 'HSS-2026-06B',
    level: 'L1',
    triggeredBy: 'particle_settling',
    triggerValue: 13.2,
    thresholdValue: 10.0,
    thresholdRatio: 1.32,
    triggeredAt: new Date(baseTime - 45 * 60 * 1000).toISOString(),
    status: 'review_approved',
    reviewerId: 'u_phys1',
    reviewerName: '李研究员',
    reviewComment: 'HSS特征确认，已将太阳风Bz从-3.5调整为-4.2并重新模拟',
    reviewedAt: new Date(baseTime - 35 * 60 * 1000).toISOString(),
    autoAdjusted: true,
    resimulated: true,
  },
  {
    id: 'alert_003',
    taskId: 'task_002',
    eventName: 'CME-2026-06A',
    level: 'L2',
    triggeredBy: 'electric_field',
    triggerValue: 8.4,
    thresholdValue: 5.0,
    thresholdRatio: 1.68,
    triggeredAt: new Date(baseTime - 3 * 3600 * 1000).toISOString(),
    status: 'resolved',
    reviewerId: 'u_phys2',
    reviewerName: '陈博士',
    reviewComment: '典型CME驱动电场，与历史事件匹配度92%',
    reviewedAt: new Date(baseTime - 2.8 * 3600 * 1000).toISOString(),
    autoAdjusted: false,
    resimulated: false,
  },
  {
    id: 'alert_004',
    taskId: 'task_006',
    eventName: 'SIR-2026-06D',
    level: 'L1',
    triggeredBy: 'particle_settling',
    triggerValue: 11.6,
    thresholdValue: 10.0,
    thresholdRatio: 1.16,
    triggeredAt: new Date(baseTime - 90 * 60 * 1000).toISOString(),
    status: 'pending_review',
    autoAdjusted: false,
    resimulated: false,
  },
  {
    id: 'alert_005',
    taskId: 'task_007',
    eventName: 'CME-2026-06A',
    level: 'L2',
    triggeredBy: 'both',
    triggerValue: 9.8,
    thresholdValue: 5.0,
    thresholdRatio: 1.96,
    triggeredAt: new Date(baseTime - 7 * 3600 * 1000).toISOString(),
    status: 'review_rejected',
    reviewerId: 'u_phys1',
    reviewerName: '李研究员',
    reviewComment: '数值发散导致的伪信号，非真实物理过程',
    reviewedAt: new Date(baseTime - 6.8 * 3600 * 1000).toISOString(),
    autoAdjusted: false,
    resimulated: false,
  },
];

// ==================== Mock Adjustment Logs ====================
export const mockAdjustmentLogs: ParameterAdjustmentLog[] = [
  {
    id: 'adj_001',
    alertId: 'alert_002',
    taskId: 'task_003',
    beforeParams: { velocity: 580, density: 12, magneticFieldBx: -0.5, magneticFieldBy: 3.2, magneticFieldBz: -3.5 },
    afterParams: { velocity: 590, density: 14, magneticFieldBx: -0.6, magneticFieldBy: 3.5, magneticFieldBz: -4.2 },
    reason: '基于L1预警触发，上调Bz南向分量20%，速度与密度小幅上调以匹配HSS典型特征',
    adjustedBy: 'u_phys1',
    adjustedByName: '李研究员',
    adjustedAt: new Date(baseTime - 34 * 60 * 1000).toISOString(),
  },
];

// ==================== Mock Approvals ====================
export const mockApprovalsPending: { task: SimulationTask; level: 1 | 2 }[] = [
  { task: mockTasks[1], level: 2 }, // 已完成但未二级审批？mock逻辑：实际task_002已全通过，换两个
];

export const mockApprovalRecords: ApprovalRecord[] = [
  {
    id: 'app_001',
    taskId: 'task_002',
    level: 1,
    approverId: 'u_valid1',
    approverName: '王验证',
    decision: 'approved',
    comment: 'Courant峰值0.85<1，残差1e-6收敛，质量守恒误差0.03%，数值全稳定',
    createdAt: new Date(baseTime - 1.8 * 3600 * 1000).toISOString(),
  },
  {
    id: 'app_002',
    taskId: 'task_002',
    level: 2,
    approverId: 'u_analy1',
    approverName: '赵分析',
    decision: 'approved',
    comment: '电场预测与ACE卫星观测偏差6.2%，Dst预测趋势吻合，已推送保障团队',
    createdAt: new Date(baseTime - 1.3 * 3600 * 1000).toISOString(),
  },
];

export const mockStabilityReport: StabilityReport = {
  taskId: 'task_002',
  courantNumberMax: 0.85,
  courantNumberAcceptable: true,
  residualConvergence: Array.from({ length: 20 }, (_, i) => ({
    step: (i + 1) * 200,
    residual: Math.exp(-i * 0.55) * 1e-2,
  })),
  converged: true,
  massConservationError: 0.032,
  energyConservationError: 0.087,
  overallStable: true,
  generatedAt: new Date(baseTime - 1.9 * 3600 * 1000).toISOString(),
};

// ==================== Mock Event Deviations ====================
export const mockDeviations: EventDeviation[] = [
  {
    eventName: 'CME-2026-06A',
    simulationCount: 3,
    lastThreePredictions: [6.2, 7.8, 11.5],
    deviationPercent: 35.2,
    exceededThreshold: true,
    tasksPaused: false,
    lastChecked: new Date(baseTime).toISOString(),
  },
  {
    eventName: 'HSS-2026-06B',
    simulationCount: 2,
    lastThreePredictions: [3.8, 4.2, 0],
    deviationPercent: 9.5,
    exceededThreshold: false,
    tasksPaused: false,
    lastChecked: new Date(baseTime).toISOString(),
  },
  {
    eventName: 'SUBSTORM-06C',
    simulationCount: 1,
    lastThreePredictions: [5.1, 0, 0],
    deviationPercent: 0,
    exceededThreshold: false,
    tasksPaused: false,
    lastChecked: new Date(baseTime).toISOString(),
  },
];

// ==================== Mock Reports ====================
function generatePotentialMap(): number[][] {
  const n = 36;
  const map: number[][] = [];
  for (let i = 0; i < n; i++) {
    const row: number[] = [];
    for (let j = 0; j < n; j++) {
      const lat = (i / n) * 180 - 90;
      const lon = (j / n) * 360 - 180;
      const r = Math.sqrt(((lat - 70) / 20) ** 2 + ((lon) / 60) ** 2);
      const val = 120 * Math.exp(-r * 0.9) * Math.cos((lon / 180) * Math.PI * 1.5);
      row.push(Math.round(val * 100) / 100);
    }
    map.push(row);
  }
  return map;
}

function generateSettlingHeatmap(): number[][] {
  const rows = 18;
  const cols = 24;
  const hm: number[][] = [];
  for (let i = 0; i < rows; i++) {
    const row: number[] = [];
    for (let j = 0; j < cols; j++) {
      const lat = 50 + (i / rows) * 40;
      const mlt = (j / cols) * 24;
      const r = Math.sqrt(((lat - 67) / 8) ** 2 + ((mlt - 22) / 3) ** 2 + ((mlt - 2) / 4) ** 2 * 0);
      const r2 = Math.sqrt(((lat - 65) / 8) ** 2 + ((mlt - 2) / 3) ** 2);
      const v = 120 * Math.exp(-r * 1.1) + 90 * Math.exp(-r2 * 1.0);
      row.push(Math.round(v));
    }
    hm.push(row);
  }
  return hm;
}

function genGeomagPred(): {
  kpPrediction: Array<{ time: string; value: number }>;
  dstPrediction: Array<{ time: string; value: number }>;
  aePrediction: Array<{ time: string; value: number }>;
  stormProbability: number;
} {
  const kpPrediction: Array<{ time: string; value: number }> = [];
  const dstPrediction: Array<{ time: string; value: number }> = [];
  const aePrediction: Array<{ time: string; value: number }> = [];
  for (let h = 0; h < 24; h++) {
    const t = new Date(baseTime + h * 3600 * 1000);
    const hh = String(t.getUTCHours()).padStart(2, '0');
    const stamp = `${hh}:00`;
    const kp = 5.5 + 3 * Math.sin((h - 6) / 24 * Math.PI * 2);
    kpPrediction.push({ time: stamp, value: Math.min(9, Math.max(0, kp)) });
    const dst = -150 * Math.exp(-((h - 10) ** 2) / 40);
    dstPrediction.push({ time: stamp, value: Math.round(dst) });
    const ae = 400 + 1200 * Math.exp(-((h - 8) ** 2) / 30);
    aePrediction.push({ time: stamp, value: Math.round(ae) });
  }
  return { kpPrediction, dstPrediction, aePrediction, stormProbability: 0.92 };
}

function genFieldLines(): Array<{ id: number; points: [number, number, number][] }> {
  const lines: Array<{ id: number; points: [number, number, number][] }> = [];
  for (let l = 0; l < 20; l++) {
    const points: [number, number, number][] = [];
    const startLat = -70 + (l / 20) * 140;
    const startLon = -45 + (l % 5) * 22.5;
    const L = 4 + (l % 6);
    for (let s = 0; s <= 40; s++) {
      const t = (s / 40) * Math.PI;
      const r = L * Math.sin(t) ** 2;
      const lat = startLat + 15 * Math.cos(t);
      const lon = startLon;
      points.push([
        r * Math.cos((lat * Math.PI) / 180) * Math.cos((lon * Math.PI) / 180),
        r * Math.sin((lat * Math.PI) / 180),
        r * Math.cos((lat * Math.PI) / 180) * Math.sin((lon * Math.PI) / 180),
      ]);
    }
    lines.push({ id: l, points });
  }
  return lines;
}

export const mockReport: SimulationReport = {
  id: 'report_002',
  taskId: 'task_002',
  eventName: 'CME-2026-06A',
  generatedAt: new Date(baseTime - 1.9 * 3600 * 1000).toISOString(),
  sections: {
    magnetosphereTopology: {
      fieldLineData: genFieldLines(),
      magnetopauseShape: Array.from({ length: 50 }, (_, i) => {
        const theta = (i / 50) * Math.PI - Math.PI / 2;
        const r = 10.5 + Math.cos(theta) * 2.5;
        return [r * Math.cos(theta), r * Math.sin(theta)];
      }),
    },
    ionospherePotential: {
      potentialMap2D: generatePotentialMap(),
      maxPotentialKV: 135.6,
      minPotentialKV: -128.3,
      latBins: Array.from({ length: 36 }, (_, i) => -90 + (i * 180) / 36),
      lonBins: Array.from({ length: 36 }, (_, j) => -180 + (j * 360) / 36),
    },
    particleSettling: {
      fluxHeatmap: generateSettlingHeatmap(),
      totalFlux: 47.8,
      latitudeBins: Array.from({ length: 18 }, (_, i) => 50 + (i * 40) / 18),
      localTimeBins: Array.from({ length: 24 }, (_, j) => j),
    },
    geomagneticPrediction: genGeomagPred(),
  },
};

export const mockReportList = mockTasks
  .filter(t => t.status === 'completed')
  .map(t => ({
    id: `report_${t.id.slice(-3)}`,
    taskId: t.id,
    taskName: t.name,
    eventName: t.eventName,
    creatorName: t.creatorName,
    generatedAt: t.completedAt ?? new Date().toISOString(),
  }));

// ==================== Mock Stats (Dashboard) ====================
export const mockTodayStats: DailyStats = {
  date: '2026-06-15',
  totalTasks: 12,
  completedTasks: 7,
  completionRate: 58.3,
  alertsTriggered: 5,
  alertsL1: 2,
  alertsL2: 2,
  alertsL3: 1,
  avgWarningLeadMinutes: 38.5,
  avgPredictionAccuracy: 89.7,
  avgResponseMinutes: 4.2,
  systemUptimePercent: 99.98,
  deviatedEvents: 1,
};

export const mockRadarMetrics: RadarMetrics = {
  completionRate: 88,
  predictionAccuracy: 90,
  warningLeadTime: 78,
  responseSpeed: 95,
  numericalStability: 92,
  systemAvailability: 99,
};

export const mockAlertTimeline: AlertTimelineItem[] = [
  { date: '06-09', level: 'L1', eventName: 'HSS-A', count: 1 },
  { date: '06-10', level: 'L2', eventName: 'SUBSTORM-B', count: 1 },
  { date: '06-11', level: 'L1', eventName: 'SIR-C', count: 1 },
  { date: '06-12', level: 'L1', eventName: 'HSS-D', count: 1 },
  { date: '06-13', level: 'L2', eventName: 'CME-E', count: 1 },
  { date: '06-14', level: 'L3', eventName: 'CME-2026-06A', count: 2 },
  { date: '06-15', level: 'L3', eventName: 'CME-2026-06A', count: 1 },
];

// ==================== Mock Recommend Schemes ====================
export const mockRecommendSchemes: RecommendScheme[] = [
  {
    id: 'scheme_001',
    name: 'CME事件强耦合方案',
    description: '针对南向IMF驱动的CME事件，采用高分辨率极区加密+LFM参数化，历史精度94%',
    parameterPreset: { velocity: 700, density: 35, magneticFieldBx: 2.0, magneticFieldBy: -7.5, magneticFieldBz: -12.0 },
    meshPreset: {
      minResolutionKm: 200,
      maxRefinementLevel: 6,
      refinementRegions: [
        { name: '极冠-极光卵', latRange: [60, 82], lonRange: [-180, 180], priority: 2 },
        { name: '磁层顶-DaySide', latRange: [-30, 30], lonRange: [-20, 20], priority: 1 },
      ],
    },
    historicalAccuracy: 94.2,
    averageComputeTimeMinutes: 52,
    recommendationScore: 0.96,
    similarCases: 127,
  },
  {
    id: 'scheme_002',
    name: 'HSS高速流标准方案',
    description: '针对冕洞高速流，采用中等分辨率+Baker参数化，平衡速度与精度',
    parameterPreset: { velocity: 580, density: 15, magneticFieldBx: -0.5, magneticFieldBy: 3.0, magneticFieldBz: -4.0 },
    meshPreset: {
      minResolutionKm: 350,
      maxRefinementLevel: 4,
      refinementRegions: [{ name: '极光卵', latRange: [60, 80], lonRange: [-180, 180], priority: 1 }],
    },
    historicalAccuracy: 88.6,
    averageComputeTimeMinutes: 28,
    recommendationScore: 0.82,
    similarCases: 89,
  },
  {
    id: 'scheme_003',
    name: '宁静日快速校准方案',
    description: '低分辨率粗网格，适合背景场校准与测试，15分钟内出结果',
    parameterPreset: { velocity: 400, density: 7, magneticFieldBx: 0.5, magneticFieldBy: 1.5, magneticFieldBz: 1.0 },
    meshPreset: {
      minResolutionKm: 600,
      maxRefinementLevel: 3,
      refinementRegions: [],
    },
    historicalAccuracy: 80.1,
    averageComputeTimeMinutes: 12,
    recommendationScore: 0.68,
    similarCases: 56,
  },
];

export const mockSimilarMatches: SimilarSimulationMatch[] = [
  {
    taskId: 'task_2026_0421_003',
    taskName: 'CME-2026-04-强磁暴事件',
    eventName: 'CME-2026-04A',
    similarityScore: 0.93,
    params: { velocity: 735, density: 40, magneticFieldBx: 2.3, magneticFieldBy: -8.9, magneticFieldBz: -13.5 },
    resultMetrics: {
      maxElectricField: 13.2,
      maxCrossPolarCapPotential: 198.5,
      totalSettlingEnergy: 52.3,
    },
    completedAt: '2026-04-21T14:20:00Z',
  },
  {
    taskId: 'task_2026_0515_001',
    taskName: 'CME-FRP-磁云事件',
    eventName: 'CME-2026-05B',
    similarityScore: 0.87,
    params: { velocity: 695, density: 32, magneticFieldBx: 1.6, magneticFieldBy: -7.1, magneticFieldBz: -11.0 },
    resultMetrics: {
      maxElectricField: 10.8,
      maxCrossPolarCapPotential: 172.1,
      totalSettlingEnergy: 41.6,
    },
    completedAt: '2026-05-15T09:45:00Z',
  },
  {
    taskId: 'task_2026_0308_002',
    taskName: 'ICME-鞘层驱动事件',
    eventName: 'ICME-2026-03A',
    similarityScore: 0.79,
    params: { velocity: 660, density: 42, magneticFieldBx: 3.0, magneticFieldBy: -9.5, magneticFieldBz: -10.2 },
    resultMetrics: {
      maxElectricField: 9.6,
      maxCrossPolarCapPotential: 158.4,
      totalSettlingEnergy: 38.9,
    },
    completedAt: '2026-03-08T22:10:00Z',
  },
];

// ==================== Mock Task Logs ====================
export const mockTaskLogs: Record<string, TaskLogEntry[]> = {
  task_001: [
    { id: 'l1', taskId: 'task_001', timestamp: new Date(baseTime).toISOString(), status: 'pending', message: '任务创建：参数校验中...', operator: '李研究员' },
    { id: 'l2', taskId: 'task_001', timestamp: new Date(baseTime + 30 * 1000).toISOString(), status: 'pending', message: '太阳风参数 & 电离层剖面 校验通过' },
    { id: 'l3', taskId: 'task_001', timestamp: new Date(baseTime + 120 * 1000).toISOString(), status: 'meshing', message: '启动自适应网格生成器 v3.2' },
    { id: 'l4', taskId: 'task_001', timestamp: new Date(baseTime + 10 * 60 * 1000).toISOString(), status: 'meshing', message: '网格完成：3,284,521 节点 / 18,492,770 单元' },
    { id: 'l5', taskId: 'task_001', timestamp: new Date(baseTime + 12 * 60 * 1000).toISOString(), status: 'computing', message: 'MHD-电离层耦合求解器启动，Δt=0.5s' },
    { id: 'l6', taskId: 'task_001', timestamp: new Date(baseTime + 35 * 60 * 1000).toISOString(), status: 'computing', message: '⚡ 触发L3预警：电场 12.85 > 5.0 阈值' },
  ],
};

// ==================== Thresholds ====================
export const mockThresholds: ThresholdConfig = {
  electricFieldStormThreshold: 5.0,
  particleSettlingWarningLevel1: 10.0,
  particleSettlingWarningLevel2: 30.0,
  particleSettlingWarningLevel3: 60.0,
  predictionDeviationThreshold: 0.2,
};
