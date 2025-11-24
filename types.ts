export interface CurriculumData {
  competenciasPorArea: Record<string, Array<{
    competencia: string;
    capacidades: string[];
  }>>;
  enfoquesTransversales: Record<string, string[]>;
  ciclosPorGrado: Record<string, string>;
  duracionesTiempo: Record<string, { inicio: string; desarrollo: string; cierre: string }>;
}

export interface FormData {
  // Section 1: Basic
  institucion?: string;
  ugel?: string;
  docente?: string;
  grado?: string;
  seccion?: string;
  ciclo?: string;
  fecha?: string;
  duracion?: string;

  // Section 2: Area
  titulo?: string;
  area?: string;
  competencia?: string;
  capacidades?: string[];
  desempeno?: string;

  // Section 3: Purpose
  queAprenderan?: string;
  comoAprenderan?: string;
  enfoqueTransversal?: string;
  valor?: string;
  actitudObservable?: string;

  // Section 4: Evaluation
  evidencia?: string;
  criterios?: string;
  instrumento?: string;
  tipoRetroalimentacion?: string;

  // Section 5: Resources
  organizacionEstudiantes?: string;
  recursos?: string;
  antesSesion?: string;

  // Section 6: Worksheet
  incluirFicha?: boolean;
  tipoFicha?: string;
  numEjercicios?: string;
  contenidoFicha?: string;
  formatoFicha?: string;

  // Section 7: Extra
  iaObjetivo?: string;
  preguntasMetacognicion?: string;
  estrategiasEspecificas?: string;
  adaptaciones?: string;
  notasAdicionales?: string;
}

export interface SectionConfig {
  id: number;
  icon: string;
  title: string;
  color: string;
  borderColor: string;
  image: string;
}

export type RestrictionLevel = 1 | 2 | 3 | 4 | 5;

export interface RestrictionConfig {
  name: string;
  description: string;
  instruction: string;
}

export interface SmartTemplate {
  key: keyof FormData;
  label: string;
  text: string;
}