
import { StrategicPlan } from './types';

export const INITIAL_PLAN: StrategicPlan = {
  milestone: "Optimizar el ecosistema de atracción y retención de talento mediante el rediseño de perfiles estratégicos, herramientas de evaluación robustas, inteligencia artificial y analítica predictiva para reducir la rotación en 5 puntos porcentuales (5PP) para el año 2026 y asegurar la continuidad del liderazgo.",
  phases: [
    {
      title: "Fase 1: Rediseño de Perfiles de Cargo Estratégicos",
      timeline: "Mes 1",
      description: "Actualización de manuales de funciones con énfasis en competencias críticas y niveles de dominio para cargos clave.",
      actions: [
        { task: "Levantamiento y actualización de perfiles para cargos C-Level y Gerencias medias.", deliverable: "Diccionario de competencias y manual de perfiles actualizado.", responsible: "Especialista de Desarrollo", status: "pending" },
        { task: "Definición de niveles de dominio deseados (1-5) para cada competencia técnica y conductual.", deliverable: "Matriz de niveles de competencia por cargo clave.", responsible: "Líder de Selección", status: "pending" }
      ]
    },
    {
      title: "Fase 2: Diagnóstico y Rediseño de Evaluación",
      timeline: "Mes 2 - 3",
      description: "Actualización de la batería de pruebas alineadas a los nuevos perfiles y competencias definidas.",
      actions: [
        { task: "Auditoría de pruebas DISC actuales y selección de proveedor de evaluaciones robustas.", deliverable: "Informe de Benchmark y nuevo set de pruebas.", responsible: "Líder de Selección", status: "pending" },
        { task: "Mapeo de indicadores de pruebas vs niveles de competencia deseados.", deliverable: "Algoritmo de 'Fit' por cargo.", responsible: "Analista de Selección Senior", status: "pending" }
      ]
    },
    {
      title: "Fase 3: Integración de IA en Reclutamiento",
      timeline: "Mes 4 - 5",
      description: "Implementación de herramientas de IA para filtrado basado en la nueva arquitectura de competencias.",
      actions: [
        { task: "Implementación de ATS con motor de IA para screening basado en competencias.", deliverable: "Plataforma configurada y operativa.", responsible: "TI + Selección", status: "pending" },
        { task: "Entrenamiento de la IA en los perfiles estratégicos rediseñados.", deliverable: "Modelos de ranking validados.", responsible: "Analista de Selección Senior", status: "pending" }
      ]
    },
    {
      title: "Fase 4: Analítica de Retención y Action Plans",
      timeline: "Mes 6 - 8",
      description: "Estructura de seguimiento de rotación vinculada al desempeño por competencias.",
      actions: [
        { task: "Diseño de Dashboard de rotación con segmentación por causa (Liderazgo, Compensación, etc).", deliverable: "Dashboard en PowerBI / Tableau.", responsible: "Analista de Datos HR", status: "pending" },
        { task: "Despliegue de programas de 'Liderazgo Consciente' y revisión de bandas salariales.", deliverable: "Reporte de ejecución de planes de acción.", responsible: "Gerente de HR / Compensación", status: "pending" }
      ]
    }
  ],
  resources: {
    budget: "$32,000 USD total (Consultoría de perfiles, Suscripciones, y Capacitación)",
    humanTalent: ["Líder de Selección", "Analista de Datos HR", "Especialista en Desarrollo", "Equipo de TI", "Consultor Externo de Perfiles"],
    tools: ["Software de Gestión de Perfiles", "Nuevas Pruebas DISC", "ATS con IA", "Software de BI", "Encuestas de Salida Automatizadas"]
  },
  bottlenecks: [
    "Resistencia de gerentes de área al cambio en la definición de sus perfiles.",
    "Curva de aprendizaje de la IA en procesos de selección.",
    "Disponibilidad de tiempo de TI para integraciones de bases de datos."
  ]
};
