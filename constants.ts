import { CurriculumData, RestrictionConfig, SectionConfig, SmartTemplate } from "./types";

export const DATA: CurriculumData = {
    competenciasPorArea: {
        "Comunicación": [
            {
                competencia: "Se comunica oralmente en su lengua materna",
                capacidades: [
                    "Obtiene información del texto oral",
                    "Infiere e interpreta información del texto oral",
                    "Adecua, organiza y desarrolla las ideas de forma coherente y cohesionada",
                    "Utiliza recursos no verbales y paraverbales de forma estratégica",
                    "Interactúa estratégicamente con distintos interlocutores",
                    "Reflexiona y evalúa la forma, el contenido y contexto del texto oral"
                ]
            },
            {
                competencia: "Lee diversos tipos de textos escritos en lengua materna",
                capacidades: [
                    "Obtiene información del texto escrito",
                    "Infiere e interpreta información del texto",
                    "Reflexiona y evalúa la forma, el contenido y el contexto del texto"
                ]
            },
            {
                competencia: "Escribe diversos tipos de textos en lengua materna",
                capacidades: [
                    "Adecúa el texto a la situación comunicativa",
                    "Organiza y desarrolla las ideas de forma coherente y cohesionada",
                    "Utiliza convenciones del lenguaje escrito de forma pertinente",
                    "Reflexiona y evalúa la forma, el contenido y contexto del texto escrito"
                ]
            }
        ],
        "Matemática": [
            {
                competencia: "Resuelve problemas de cantidad",
                capacidades: [
                    "Traduce cantidades a expresiones numéricas",
                    "Comunica su comprensión sobre los números y las operaciones",
                    "Usa estrategias y procedimientos de estimación y cálculo",
                    "Argumenta afirmaciones sobre las relaciones numéricas y las operaciones"
                ]
            },
            {
                competencia: "Resuelve problemas de regularidad, equivalencia y cambio",
                capacidades: [
                    "Traduce datos y condiciones a expresiones algebraicas",
                    "Comunica su comprensión sobre las relaciones algebraicas",
                    "Usa estrategias y procedimientos para encontrar reglas generales",
                    "Argumenta afirmaciones sobre relaciones de cambio y equivalencia"
                ]
            },
            {
                competencia: "Resuelve problemas de forma, movimiento y localización",
                capacidades: [
                    "Modela objetos con formas geométricas y sus transformaciones",
                    "Comunica su comprensión sobre las formas y relaciones geométricas",
                    "Usa estrategias y procedimientos para orientarse en el espacio",
                    "Argumenta afirmaciones sobre relaciones geométricas"
                ]
            },
            {
                competencia: "Resuelve problemas de gestión de datos e incertidumbre",
                capacidades: [
                    "Representa datos con gráficos y medidas estadísticas o probabilísticas",
                    "Comunica la comprensión de los conceptos estadísticos y probabilísticos",
                    "Usa estrategias y procedimientos para recopilar y procesar datos",
                    "Sustenta conclusiones o decisiones con base en información obtenida"
                ]
            }
        ],
        "Ciencia y Tecnología": [
            {
                competencia: "Indaga mediante métodos científicos para construir conocimientos",
                capacidades: [
                    "Problematiza situaciones para hacer indagación",
                    "Diseña estrategias para hacer indagación",
                    "Genera y registra datos e información",
                    "Analiza datos e información",
                    "Evalúa y comunica el proceso y los resultados de su indagación"
                ]
            },
            {
                competencia: "Explica el mundo físico basándose en conocimientos sobre los seres vivos, materia y energía, biodiversidad, Tierra y universo",
                capacidades: [
                    "Comprende y usa conocimientos sobre los seres vivos, materia y energía, biodiversidad, Tierra y universo",
                    "Evalúa las implicancias del saber y del quehacer científico y tecnológico"
                ]
            },
            {
                competencia: "Diseña y construye soluciones tecnológicas para resolver problemas de su entorno",
                capacidades: [
                    "Determina una alternativa de solución tecnológica",
                    "Diseña la alternativa de solución tecnológica",
                    "Implementa y valida alternativas de solución tecnológica",
                    "Evalúa y comunica el funcionamiento y los impactos de su alternativa de solución tecnológica"
                ]
            }
        ],
        "Personal Social": [
            {
                competencia: "Construye su identidad",
                capacidades: [
                    "Se valora a sí mismo",
                    "Autorregula sus emociones",
                    "Reflexiona y argumenta éticamente",
                    "Vive su sexualidad de manera integral según su etapa de desarrollo"
                ]
            },
            {
                competencia: "Convive y participa democráticamente en la búsqueda del bien común",
                capacidades: [
                    "Interactúa con todas las personas",
                    "Construye normas y asume acuerdos y leyes",
                    "Maneja conflictos de manera constructiva",
                    "Delibera sobre asuntos públicos",
                    "Participa en acciones que promueven el bienestar común"
                ]
            },
            {
                competencia: "Construye interpretaciones históricas",
                capacidades: [
                    "Interpreta críticamente fuentes diversas",
                    "Comprende el tiempo histórico",
                    "Explica y argumenta procesos históricos"
                ]
            },
            {
                competencia: "Gestiona responsablemente el espacio y el ambiente",
                capacidades: [
                    "Comprende las relaciones entre los elementos naturales y sociales",
                    "Maneja fuentes de información para comprender el espacio geográfico",
                    "Genera acciones para conservar el ambiente local y global"
                ]
            },
            {
                competencia: "Gestiona responsablemente los recursos económicos",
                capacidades: [
                    "Comprende las relaciones entre los elementos del sistema económico y financiero",
                    "Toma decisiones económicas y financieras"
                ]
            }
        ],
        "Arte y Cultura": [
            {
                competencia: "Aprecia de manera crítica manifestaciones artístico-culturales",
                capacidades: [
                    "Percibe manifestaciones artístico-culturales",
                    "Contextualiza las manifestaciones artístico-culturales",
                    "Reflexiona creativa y críticamente sobre las manifestaciones artístico-culturales"
                ]
            },
            {
                competencia: "Crea proyectos desde los lenguajes artísticos",
                capacidades: [
                    "Explora y experimenta los lenguajes de las artes",
                    "Aplica procesos de creación",
                    "Evalúa y comunica sus procesos y proyectos"
                ]
            }
        ],
        "Educación Física": [
            {
                competencia: "Se desenvuelve de manera autónoma a través de su motricidad",
                capacidades: [
                    "Comprende su cuerpo",
                    "Se expresa corporalmente"
                ]
            },
            {
                competencia: "Asume una vida saludable",
                capacidades: [
                    "Comprende las relaciones entre la actividad física, alimentación, postura e higiene personal y del ambiente, y la salud",
                    "Incorpora prácticas que mejoran su calidad de vida"
                ]
            },
            {
                competencia: "Interactúa a través de sus habilidades sociomotrices",
                capacidades: [
                    "Se relaciona utilizando sus habilidades sociomotrices",
                    "Crea y aplica estrategias y tácticas de juego"
                ]
            }
        ],
        "Educación Religiosa": [
            {
                competencia: "Construye su identidad como persona humana, amada por Dios, digna, libre y trascendente",
                capacidades: [
                    "Conoce a Dios y asume su identidad religiosa como persona digna, libre y trascendente",
                    "Cultiva y valora las manifestaciones religiosas de su entorno"
                ]
            },
            {
                competencia: "Asume la experiencia del encuentro personal y comunitario con Dios en su proyecto de vida",
                capacidades: [
                    "Transforma su entorno desde el encuentro personal y comunitario con Dios",
                    "Actúa coherentemente en razón de su fe según los principios de su conciencia moral"
                ]
            }
        ]
    },
    enfoquesTransversales: {
        "Enfoque de Derechos": ["Conciencia de derechos", "Libertad y responsabilidad", "Diálogo y concertación"],
        "Enfoque Inclusivo o de Atención a la Diversidad": ["Respeto por las diferencias", "Equidad en la enseñanza", "Confianza en la persona"],
        "Enfoque Intercultural": ["Respeto a la identidad cultural", "Justicia", "Diálogo intercultural"],
        "Enfoque de Igualdad de Género": ["Igualdad y dignidad", "Justicia", "Empatía"],
        "Enfoque Ambiental": ["Solidaridad planetaria", "Justicia y solidaridad", "Respeto a toda forma de vida"],
        "Enfoque Orientación al Bien Común": ["Equidad y justicia", "Solidaridad", "Empatía", "Responsabilidad"],
        "Enfoque Búsqueda de la Excelencia": ["Flexibilidad y apertura", "Superación personal"]
    },
    ciclosPorGrado: {
        "1°": "III", "2°": "III", "3°": "IV", "4°": "IV", "5°": "V", "6°": "V"
    },
    duracionesTiempo: {
        "45 min [1h]": { inicio: "10 min", desarrollo: "30 min", cierre: "5 min" },
        "90 min [2h]": { inicio: "15-20 min", desarrollo: "50-60 min", cierre: "10-15 min" },
        "135 min [3h]": { inicio: "20-25 min", desarrollo: "90-100 min", cierre: "15-20 min" },
        "180 min [4h]": { inicio: "25-30 min", desarrollo: "120-140 min", cierre: "20-25 min" }
    }
};

export const SECTIONS: Record<number, SectionConfig> = {
    1: { 
        id: 1, 
        icon: '📋', 
        title: 'Datos Básicos', 
        color: 'text-blue-500', 
        borderColor: 'border-blue-500',
        image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=2022&auto=format&fit=crop'
    },
    2: { 
        id: 2, 
        icon: '🎯', 
        title: 'Área y Competencia', 
        color: 'text-emerald-500', 
        borderColor: 'border-emerald-500',
        image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=2070&auto=format&fit=crop'
    },
    3: { 
        id: 3, 
        icon: '✨', 
        title: 'Propósito', 
        color: 'text-violet-500', 
        borderColor: 'border-violet-500',
        image: 'https://images.unsplash.com/photo-1516979187457-637abb4f9353?q=80&w=2070&auto=format&fit=crop'
    },
    4: { 
        id: 4, 
        icon: '📊', 
        title: 'Evaluación', 
        color: 'text-amber-500', 
        borderColor: 'border-amber-500',
        image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop'
    },
    5: { 
        id: 5, 
        icon: '🔧', 
        title: 'Recursos', 
        color: 'text-pink-500', 
        borderColor: 'border-pink-500',
        image: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?q=80&w=2073&auto=format&fit=crop'
    },
    6: { 
        id: 6, 
        icon: '📄', 
        title: 'Ficha de Trabajo', 
        color: 'text-teal-500', 
        borderColor: 'border-teal-500',
        image: 'https://images.unsplash.com/photo-1588345921523-c2dcdb7f1dcd?q=80&w=2070&auto=format&fit=crop'
    },
    7: { 
        id: 7, 
        icon: '🎨', 
        title: 'Opciones Extra', 
        color: 'text-indigo-500', 
        borderColor: 'border-indigo-500',
        image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop'
    }
};

export const RESTRICTION_LEVELS: Record<number, RestrictionConfig> = {
    1: {
        name: 'OBLIGATORIO ESTRICTO',
        description: 'Obligatorio - Seguir TODO exactamente',
        instruction: `\n⚠️ NIVEL DE RESTRICCIÓN APLICADO: 1 - OBLIGATORIO ESTRICTO\nLa IA DEBE cumplir de manera ESTRICTA y OBLIGATORIA las siguientes reglas:\n✓ DEBES seguir TODAS las indicaciones proporcionadas sin excepción\n✓ NO PUEDES omitir ningún dato que haya sido completado en el formulario\n✓ Libertad Creativa: 0% | Fidelidad Total: 100%`
    },
    2: {
        name: 'MUY IMPORTANTE',
        description: 'Muy Importante - Cumplir mayoría',
        instruction: `\n⚠️ NIVEL DE RESTRICCIÓN APLICADO: 2 - MUY IMPORTANTE\nLa IA DEBE cumplir con ALTA PRIORIDAD las siguientes reglas:\n✓ Sigue fielmente los datos principales proporcionados en el formulario\n✓ Respeta la estructura general solicitada en su totalidad\n✓ Libertad Creativa: 10% | Fidelidad: 90%`
    },
    3: {
        name: 'IMPORTANTE',
        description: 'Importante - Seguir principales',
        instruction: `\n⚠️ NIVEL DE RESTRICCIÓN APLICADO: 3 - IMPORTANTE\nLa IA DEBE cumplir con PRIORIDAD MODERADA las siguientes reglas:\n✓ Respeta los datos clave proporcionados en el formulario\n✓ Mantén la estructura general de la sesión de aprendizaje\n✓ Libertad Creativa: 30% | Fidelidad: 70%`
    },
    4: {
        name: 'SUGERIDO',
        description: 'Sugerido - Puede adaptar',
        instruction: `\n⚠️ NIVEL DE RESTRICCIÓN APLICADO: 4 - SUGERIDO\nLa IA PUEDE adaptar flexiblemente con estas consideraciones:\n✓ Los datos proporcionados son sugerencias de referencia base\n✓ Libertad Creativa: 60% | Fidelidad: 40%`
    },
    5: {
        name: 'LIBERTAD CREATIVA TOTAL',
        description: 'Libre - Libertad creativa total',
        instruction: `\n⚠️ NIVEL DE RESTRICCIÓN APLICADO: 5 - LIBERTAD CREATIVA TOTAL\nLa IA tiene LIBERTAD TOTAL con estas consideraciones:\n✓ Los datos proporcionados son meramente referencias inspiradoras\n✓ Innova y experimenta con enfoques pedagógicos creativos sin restricciones\n✓ Libertad Creativa: 100% | Fidelidad: 0%`
    }
};

export const SMART_TEMPLATES: SmartTemplate[] = [
    { key: 'desempeno', label: 'Verbo de Acción', text: 'Identifica información explícita, relevante y complementaria que se encuentra en distintas partes del texto.' },
    { key: 'queAprenderan', label: 'Meta de Hoy', text: 'Hoy aprenderemos a identificar las ideas principales del texto a través del subrayado para elaborar un resumen.' },
    { key: 'comoAprenderan', label: 'Estrategia', text: 'A través de la lectura guiada, el trabajo colaborativo y el uso de organizadores gráficos.' },
    { key: 'actitudObservable', label: 'Actitud', text: 'Los estudiantes demuestran tolerancia y respeto al escuchar las opiniones de sus compañeros durante el debate.' },
    { key: 'evidencia', label: 'Producto', text: 'Elaboración de un organizador visual (mapa mental) donde sistematizan la información relevante del texto leído.' },
    { key: 'criterios', label: 'Lista Estándar', text: '- Ubica información relevante en el texto.\n- Explica el tema y el propósito comunicativo.\n- Opina sobre el contenido del texto a partir de su experiencia.' },
    { key: 'recursos', label: 'Materiales Básicos', text: '- Fichas de lectura\n- Papelotes y plumones\n- Imágenes motivadoras\n- Lista de cotejo' },
    { key: 'antesSesion', label: 'Preparación', text: '- Revisar la información teórica sobre el tema.\n- Fotocopiar las fichas de trabajo para cada estudiante.\n- Organizar el aula en grupos de trabajo.' },
    { key: 'preguntasMetacognicion', label: 'Reflexión', text: '¿Qué aprendimos hoy? ¿Cómo lo aprendimos? ¿Qué dificultades tuvimos? ¿Para qué nos servirá lo aprendido en nuestra vida diaria?' }
];