/** Respuestas de la API del tablero. Ver bitacora-api/docs/api-tablero.md. */

export interface SimulationItem {
  simulation_id: string;
  name: string;
  sessions: number;
  last_session_at: string | null;
}

export interface SimulationList {
  simulations: SimulationItem[];
}

export interface Filters {
  furniture_id?: string | null;
  device?: string | null;
  /** Compatibilidad con la versión 1 del contrato: el tablero filtra con device. */
  mobile?: boolean | null;
  app_version?: string | null;
  from?: string | null;
  to?: string | null;
}

export interface Quartiles {
  median: number | null;
  p25: number | null;
  p75: number | null;
  sessions: number;
}

export interface SessionCounts {
  total: number;
  active: number;
  completed: number;
  abandoned: number;
  outcomes: { correct: number; incorrect: number; not_checked: number };
}

export interface Metrics {
  finish_rate: number | null;
  correct_rate: number | null;
  duration_seconds: Quartiles;
  failed_attempts: Quartiles;
  failures_by_reason: Record<string, number>;
  help: {
    usage_rate: number | null;
    median_seconds: number | null;
    correct_rate_with_help: number | null;
    correct_rate_without_help: number | null;
  };
  resets: {
    usage_rate: number | null;
    correct_rate_with_reset: number | null;
    correct_rate_without_reset: number | null;
  };
  inconsistent_sessions: number;
}

export interface SummaryGroup {
  key: string | boolean;
  sessions: SessionCounts;
  metrics: Metrics;
}

export interface Summary {
  simulation_id: string;
  filters: Required<Filters>;
  generated_at: string;
  sessions: SessionCounts;
  metrics: Metrics;
  groups?: SummaryGroup[];
}

export type GroupBy = 'furniture_id' | 'device' | 'app_version';

export interface TimelineDay {
  date: string;
  sessions: number;
  checked: number;
  correct: number;
}

export interface Timeline {
  simulation_id: string;
  tz: string;
  days: TimelineDay[];
}

export interface MortiseFailures {
  mortise: string;
  failures: number;
  sessions: number;
  by_reason: Record<string, number>;
}

export interface Failures {
  simulation_id: string;
  mortises: MortiseFailures[];
}

/** Un intento: cada reinicio del armado cierra uno (ver docs/metricas.md de bitacora-api, Reinicios). */
export interface SessionAttempt {
  outcome: 'reset' | 'checked' | 'abandoned' | 'none';
  source: 'client' | 'events';
  duration_seconds: number | null;
  joints_completed: number;
  incorrect_joints: number;
  failed_attempts: number;
  help_requests: number;
}

/**
 * Resumen de una sesión del Taller (ver docs/metricas.md de bitacora-api). Con reinicios, el
 * resultado es el del último intento y el esfuerzo es la suma de todos.
 */
export interface SessionSummary {
  source: 'client' | 'events';
  outcome: 'checked' | 'abandoned' | 'none';
  completed: boolean;
  correct: boolean;
  duration_seconds: number | null;
  time_to_first_joint_seconds: number | null;
  joints_total: number | null;
  joints_completed: number;
  incorrect_joints: number;
  connections: number;
  undos: number;
  detaches: number;
  failed_attempts: number;
  failures_by_reason: Record<string, number>;
  help_requests: number;
  help_seconds: number;
  consistent: boolean | null;
  /** Desde summary_version 2. Sin el campo, la sesión no tuvo reinicios. */
  resets?: number;
  attempts?: SessionAttempt[];
}

export interface SessionItem {
  id: string;
  alias: string;
  status: 'completed' | 'abandoned';
  closed_by: 'client' | 'server' | null;
  started_at: string;
  finished_at: string | null;
  event_count: number;
  context: { furniture_id?: string; app_version?: string; device?: string; mobile?: boolean; joints_total?: number };
  summary: SessionSummary | null;
}

export interface SessionPage {
  sessions: SessionItem[];
  next: string | null;
}

export interface SessionEvent {
  sequence: number;
  timestamp: string;
  type: string;
  data: Record<string, unknown> | null;
}

export interface SessionDetail extends SessionItem {
  events: SessionEvent[];
}
