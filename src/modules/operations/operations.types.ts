export type ExpansionOrderStatus =
  | "preorder"
  | "approved"
  | "rejected"
  | "in_execution"
  | "pending_audit"
  | "liquidated";

export type CableType =
  | "drop_1f"
  | "drop_2f"
  | "adss_12f"
  | "adss_24f"
  | "adss_48f"
  | "other";

export interface RouteWaypoint {
  lat: number;
  lng: number;
  label?: string;
}

export interface MaterialLineItem {
  id: string;
  productId?: number;
  sku?: string;
  name: string;
  unit: string;
  unitCost: number;
  plannedQty: number;
  dispatchedQty: number;
  returnedQty: number;
  actualUsedQty: number;
  plannedTotal: number;
  actualTotal: number;
  evidencePhotoUrl?: string;
  notes?: string;
  updatedAt?: string;
}

export interface CableRunEvidence {
  id: string;
  spoolId?: string;
  spoolLotCode: string;
  cableType: CableType;
  segmentLabel: string;
  startMeterMark: number;
  endMeterMark: number;
  calculatedMeters: number;
  wasteMeters: number;
  unitCostPerMeter: number;
  totalCost: number;
  startPhotoUrl: string;
  endPhotoUrl: string;
  startGps?: { lat: number; lng: number };
  endGps?: { lat: number; lng: number };
  previousSpoolEndMark?: number | null;
  continuityGapMeters: number;
  hasContinuityAlert: boolean;
  recordedBy: string;
  recordedAt: string;
  notes?: string;
}

export type FieldExpenseCategory =
  | "viaticos"
  | "alquiler_equipo"
  | "permisos"
  | "ferreteria"
  | "transporte"
  | "otros";

export interface FieldExpenseItem {
  id: string;
  category: FieldExpenseCategory;
  description: string;
  amount: number;
  receiptNumber?: string;
  receiptPhotoUrl: string;
  recordedBy: string;
  recordedAt: string;
  approvedBy?: string;
  approvedAt?: string;
}

export type LaborBillingMode = "hourly" | "per_meter" | "fixed";

export interface LaborLogItem {
  id: string;
  technicianName: string;
  role?: string;
  mode: LaborBillingMode;
  quantity: number;
  rate: number;
  totalCost: number;
  notes?: string;
  gpsLat?: number;
  gpsLng?: number;
  recordedAt: string;
}

export type SiteEvidenceCategory =
  | "pole"
  | "nap_box"
  | "splice_closure"
  | "reserve_loop"
  | "power_meter"
  | "route_start"
  | "route_end"
  | "other";

export interface SitePhotoEvidence {
  id: string;
  category: SiteEvidenceCategory;
  label: string;
  photoUrl: string;
  lat?: number;
  lng?: number;
  opticalPowerDbm?: number;
  capturedBy: string;
  capturedAt: string;
  notes?: string;
}

export interface AuditAlert {
  code:
    | "CABLE_VARIANCE_HIGH"
    | "SPOOL_CONTINUITY_GAP"
    | "BUDGET_OVERRUN"
    | "MISSING_CABLE_EVIDENCE"
    | "MISSING_RECEIPT_PHOTO";
  severity: "warning" | "critical";
  message: string;
}

export interface OrderAuditSummary {
  plannedMeters: number;
  routeMapMeters: number;
  actualCableMeters: number;
  wasteMeters: number;
  totalCableDispatchedMeters: number;
  metersVariance: number;
  metersVariancePct: number;
  plannedMaterialsCost: number;
  plannedCableCost: number;
  plannedOtherBudget: number;
  plannedTotalBudget: number;
  actualCableCost: number;
  actualMaterialsCost: number;
  actualLaborCost: number;
  actualExpensesCost: number;
  actualTotalCost: number;
  costVariance: number;
  costVariancePct: number;
  cableRunsCount: number;
  sitePhotosCount: number;
  expensesCount: number;
  alerts: AuditAlert[];
  hasCriticalAlerts: boolean;
  auditReady: boolean;
}

export interface ExpansionOrderEvent {
  id: string;
  action: string;
  actor: string;
  timestamp: string;
  details?: string;
}

export interface ExpansionOrder {
  id: string;
  code: string;
  tenantId: string;
  title: string;
  zone: string;
  description?: string;
  priority: "low" | "normal" | "high" | "urgent";
  status: ExpansionOrderStatus;

  // Planificación (Preorden)
  cableType: CableType;
  plannedCableMeters: number;
  estimatedCableUnitCost: number;
  plannedReserveMeters: number;
  plannedNapsCount: number;
  plannedPolesCount: number;
  plannedOtherBudget: number;
  varianceThresholdPct: number;
  routeWaypoints: RouteWaypoint[];
  routeMapMeters: number;

  // Aprobación y Ejecución
  createdBy: string;
  createdAt: string;
  updatedAt: string;
  approvedBy?: string;
  approvedAt?: string;
  approvalNotes?: string;
  rejectedBy?: string;
  rejectedAt?: string;
  rejectionReason?: string;

  assignedCrew?: string;
  assignedLead?: string;
  startedAt?: string;
  liquidatedAt?: string;
  liquidatedBy?: string;
  liquidationNotes?: string;
  supervisorOverrideReason?: string;

  // Registros de ejecución y evidencias
  materials: MaterialLineItem[];
  cableRuns: CableRunEvidence[];
  expenses: FieldExpenseItem[];
  laborLogs: LaborLogItem[];
  siteEvidences: SitePhotoEvidence[];
  timeline: ExpansionOrderEvent[];

  // Resumen calculado
  audit: OrderAuditSummary;
}

export interface SpoolLastMarkRecord {
  spoolKey: string;
  lotCode: string;
  lastEndMark: number;
  lastOrderId: string;
  lastOrderCode: string;
  updatedAt: string;
}
