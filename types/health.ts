// Longitudinal Health Graph (LHG) Type Definitions

export type NodeType = 
  | 'Patient'
  | 'PhysiologicalSignal'
  | 'ClinicalEntity'
  | 'Symptom'
  | 'EnvironmentalFactor'
  | 'Behavioral'

export type EdgeType =
  | 'TEMPORAL_BEFORE'
  | 'TEMPORAL_AFTER'
  | 'POTENTIALLY_CAUSED_BY'
  | 'CLINICALLY_ASSOCIATED'
  | 'STATISTICAL_DEVIATION'

export interface BaseNode {
  id: string
  node_type: NodeType
  timestamp: string
  confidence: number
}

export interface PatientNode extends BaseNode {
  node_type: 'Patient'
  patient_id: string
  age?: number
  sex?: string
  ethnicity?: string
  baseline_confidence: number
}

export interface PhysiologicalSignalNode extends BaseNode {
  node_type: 'PhysiologicalSignal'
  signal_type: 'HRV' | 'RHR' | 'SpO2' | 'sleep_stage' | 'temperature' | string
  value: number
  unit: string
  baseline_delta?: number
}

export interface ClinicalEntityNode extends BaseNode {
  node_type: 'ClinicalEntity'
  entity_type: 'diagnosis' | 'medication' | 'lab' | 'procedure'
  name: string
  start_date?: string
  end_date?: string
}

export interface SymptomNode extends BaseNode {
  node_type: 'Symptom'
  symptom: string
  severity: number // 0-10
  onset: string
  pattern?: 'progressive' | 'stable' | 'improving' | 'fluctuating'
  reported_by: 'patient' | 'clinician'
}

export interface EnvironmentalFactorNode extends BaseNode {
  node_type: 'EnvironmentalFactor'
  factor: string // e.g., 'PM2.5', 'pollen', 'heat_index'
  value: number
  location?: string
}

export type HealthNode =
  | PatientNode
  | PhysiologicalSignalNode
  | ClinicalEntityNode
  | SymptomNode
  | EnvironmentalFactorNode

export interface HealthEdge {
  id: string
  source_id: string
  target_id: string
  edge_type: EdgeType
  weight?: number
  evidence?: string[]
  timestamp: string
}

export interface LongitudinalHealthGraph {
  nodes: HealthNode[]
  edges: HealthEdge[]
  patient_id: string
  last_updated: string
  baseline_confidence: number
}

export interface ClinicalBrief {
  id: string
  patient_id: string
  generated_at: string
  summary: string
  differential_diagnosis: DifferentialDiagnosis[]
  negative_findings: string[]
  data_gaps: string[]
  suggested_next_decision: string
  confidence_score: number
}

export interface DifferentialDiagnosis {
  diagnosis: string
  confidence: number
  why_it_fits: string[]
  why_it_might_not: string[]
  disconfirming_data: string[]
  evidence_weight: number
}

export interface Alert {
  id: string
  type: 'deviation' | 'emergency' | 'warning' | 'info'
  severity: 'low' | 'medium' | 'high' | 'critical'
  message: string
  reasoning: string
  timestamp: string
  acknowledged: boolean
}
