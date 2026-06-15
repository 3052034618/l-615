// 共享类型定义

// 1. 用户与权限
export type UserRole = 'physicist' | 'validator' | 'analyst' | 'operator' | 'chief' | 'admin';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  avatar?: string;
  createdAt: string;
  lastLoginAt?: string;
}

export const ROLE_LABELS: Record<UserRole, string> = {
  physicist: '空间物理学家',
  validator: '模型验证员',
  analyst: '预警分析师',
  operator: '航天器保障',
  chief: '首席科学家',
  admin: '系统管理员',
};

export const ROLE_COLORS: Record<UserRole, string> = {
  physicist: 'aurora',
  validator: 'ion',
  analyst: 'solar',
  operator: 'stable',
  chief: 'space',
  admin: 'space',
};

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  user: User;
}

// 2. 模拟任务
export type TaskStatus = 'pending' | 'meshing' | 'computing' | 'diagnosing' | 'analyzing' | 'completed' | 'rolled_back';

export const TASK_STATUS_FLOW: TaskStatus[] = [
  'pending', 'meshing', 'computing', 'diagnosing', 'analyzing', 'completed'
];

export const TASK_STATUS_LABELS: Record<TaskStatus, string> = {
  pending: '待校验',
  meshing: '网格生成',
  computing: '耦合计算',
  diagnosing: '电场诊断',
  analyzing: '沉降分析',
  completed: '已完成',
  rolled_back: '异常回退',
};

export interface SolarWindParams {
  velocity: number;
  density: number;
  magneticFieldBx: number;
  magneticFieldBy: number;
  magneticFieldBz: number;
}

export interface IonosphereProfile {
  fileId: string;
  fileName: string;
  fileSize: number;
  format: 'netcdf' | 'csv';
  altitudeRangeKm: [number, number];
  uploadedAt: string;
}

export interface RefinementRegion {
  name: string;
  latRange: [number, number];
  lonRange: [number, number];
  priority: number;
}

export interface AdaptiveMeshConfig {
  minResolutionKm: number;
  maxRefinementLevel: number;
  refinementRegions: RefinementRegion[];
}

export interface SimulationTask {
  id: string;
  name: string;
  eventName: string;
  creatorId: string;
  creatorName: string;
  status: TaskStatus;
  solarWindParams: SolarWindParams;
  ionosphereProfile?: IonosphereProfile;
  meshConfig: AdaptiveMeshConfig;
  progress: number;
  currentStage?: string;
  estimatedRemainingMinutes?: number;
  createdAt: string;
  startedAt?: string;
  completedAt?: string;
  errorMessage?: string;
  retryCount: number;
  approvalLevel1Status?: 'pending' | 'approved' | 'rejected';
  approvalLevel2Status?: 'pending' | 'approved' | 'rejected';
  pushedToOperations: boolean;
}

export interface TaskCreateRequest {
  name: string;
  eventName: string;
  solarWindParams: SolarWindParams;
  ionosphereProfileFileId?: string;
  meshConfig: AdaptiveMeshConfig;
}

export interface TaskLogEntry {
  id: string;
  taskId: string;
  timestamp: string;
  status: TaskStatus;
  message: string;
  operator?: string;
}

// 3. 实时监控指标
export interface RealTimeMetrics {
  taskId: string;
  timestamp: string;
  magnetopausePositionRe: number;
  crossPolarCapPotentialKV: number;
  jouleHeatingRateGW: number;
  particleSettlingEnergyTW: number;
  electricFieldStrengthMvPerM: number;
  geomagneticActivityIndex: {
    Kp: number;
    Dst: number;
    AE: number;
  };
}

export interface ThresholdConfig {
  electricFieldStormThreshold: number;
  particleSettlingWarningLevel1: number;
  particleSettlingWarningLevel2: number;
  particleSettlingWarningLevel3: number;
  predictionDeviationThreshold: number;
}

// 4. 预警系统
export type AlertLevel = 'L1' | 'L2' | 'L3';
export type AlertStatus = 'pending_review' | 'review_approved' | 'review_rejected' | 'resolved';

export const ALERT_LEVEL_LABELS: Record<AlertLevel, string> = {
  L1: '注意级',
  L2: '告警级',
  L3: '紧急级',
};

export const ALERT_STATUS_LABELS: Record<AlertStatus, string> = {
  pending_review: '待复核',
  review_approved: '复核通过',
  review_rejected: '复核驳回',
  resolved: '已处理',
};

export interface Alert {
  id: string;
  taskId: string;
  eventName: string;
  level: AlertLevel;
  triggeredBy: 'electric_field' | 'particle_settling' | 'both';
  triggerValue: number;
  thresholdValue: number;
  thresholdRatio: number;
  triggeredAt: string;
  status: AlertStatus;
  reviewerId?: string;
  reviewerName?: string;
  reviewComment?: string;
  reviewedAt?: string;
  autoAdjusted: boolean;
  resimulated: boolean;
  evidenceMetrics?: {
    timestamp: string;
    magnetopauseRe: number;
    eField: number;
    settling: number;
  }[];
}

export interface ParameterAdjustmentLog {
  id: string;
  alertId: string;
  taskId: string;
  beforeParams: SolarWindParams;
  afterParams: SolarWindParams;
  reason: string;
  adjustedBy: string;
  adjustedByName: string;
  adjustedAt: string;
}

export interface AlertReviewRequest {
  decision: 'approve' | 'reject';
  comment: string;
  autoAdjust?: boolean;
  adjustedParams?: SolarWindParams;
}

// 5. 审批工作流
export interface StabilityReport {
  taskId: string;
  courantNumberMax: number;
  courantNumberAcceptable: boolean;
  residualConvergence: Array<{step: number; residual: number}>;
  converged: boolean;
  massConservationError: number;
  energyConservationError: number;
  overallStable: boolean;
  generatedAt: string;
}

export interface ApprovalRecord {
  id: string;
  taskId: string;
  level: 1 | 2;
  approverId: string;
  approverName: string;
  decision: 'approved' | 'rejected';
  comment?: string;
  stabilityReport?: StabilityReport;
  createdAt: string;
}

export interface EventDeviation {
  eventName: string;
  simulationCount: number;
  lastThreePredictions: number[];
  deviationPercent: number;
  exceededThreshold: boolean;
  tasksPaused: boolean;
  chiefNotifiedAt?: string;
  lastChecked: string;
}

// 6. 报告与推荐
export interface SimulationReport {
  id: string;
  taskId: string;
  eventName: string;
  generatedAt: string;
  sections: {
    magnetosphereTopology: {
      fieldLineData: Array<{id: number; points: [number, number, number][]}>;
      magnetopauseShape: Array<[number, number]>;
    };
    ionospherePotential: {
      potentialMap2D: number[][];
      maxPotentialKV: number;
      minPotentialKV: number;
      latBins: number[];
      lonBins: number[];
    };
    particleSettling: {
      fluxHeatmap: number[][];
      totalFlux: number;
      latitudeBins: number[];
      localTimeBins: number[];
    };
    geomagneticPrediction: {
      kpPrediction: Array<{time: string; value: number}>;
      dstPrediction: Array<{time: string; value: number}>;
      aePrediction: Array<{time: string; value: number}>;
      stormProbability: number;
    };
  };
}

export interface RecommendScheme {
  id: string;
  name: string;
  description: string;
  parameterPreset: SolarWindParams;
  meshPreset: AdaptiveMeshConfig;
  historicalAccuracy: number;
  averageComputeTimeMinutes: number;
  recommendationScore: number;
  similarCases: number;
}

export interface SimilarSimulationMatch {
  taskId: string;
  taskName: string;
  eventName: string;
  similarityScore: number;
  params: SolarWindParams;
  resultMetrics: {
    maxElectricField: number;
    maxCrossPolarCapPotential: number;
    totalSettlingEnergy: number;
  };
  completedAt: string;
}

// 7. 统计看板
export interface DailyStats {
  date: string;
  totalTasks: number;
  completedTasks: number;
  completionRate: number;
  alertsTriggered: number;
  alertsL1: number;
  alertsL2: number;
  alertsL3: number;
  avgWarningLeadMinutes: number;
  avgPredictionAccuracy: number;
  avgResponseMinutes: number;
  systemUptimePercent: number;
  deviatedEvents: number;
}

export interface RadarMetrics {
  completionRate: number;
  predictionAccuracy: number;
  warningLeadTime: number;
  responseSpeed: number;
  numericalStability: number;
  systemAvailability: number;
}

export interface AlertTimelineItem {
  date: string;
  level: AlertLevel;
  eventName: string;
  count: number;
}
