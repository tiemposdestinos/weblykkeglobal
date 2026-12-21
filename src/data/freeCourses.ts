import type { Lang } from '../types/lykke';

export interface CourseLesson {
  id: string;
  title: string;
  duration: string;
  summary: string;
  keyPoints: string[];
  exercise: string;
}

export interface FreeCourse {
  id: string;
  code: string;
  category: 'business' | 'industry' | 'trade' | 'technology' | 'trades';
  hours: number;
  level: Record<Lang, string>;
  title: Record<Lang, string>;
  summary: Record<Lang, string>;
  lessons: CourseLesson[];
}

export const FREE_COURSES: FreeCourse[] = [
  {
    id: 'course-commercial',
    code: 'LG-OPEN-101',
    category: 'business',
    hours: 24,
    level: { es: 'Básico – Intermedio', en: 'Foundations – Intermediate', fr: 'Base – Intermédiaire', it: 'Base – Intermedio' },
    title: {
      es: 'Gestión Comercial, Ventas y Negociación Internacional',
      en: 'Commercial Management, Sales & International Negotiation',
      fr: 'Gestion Commerciale, Ventes & Négociation Internationale',
      it: 'Gestione Commerciale, Vendite e Negoziazione Internazionale',
    },
    summary: {
      es: 'Curso completo gratuito con metodología práctica: prospección B2B, embudos de venta, cotizaciones internacionales y cierre consultivo.',
      en: 'Complete open course covering B2B prospecting, sales pipelines, international quoting, and consultative closing.',
      fr: 'Cours complet gratuit : prospection B2B, devis internationaux et négociation consultative.',
      it: 'Corso completo gratuito: prospezione B2B, preventivi internazionali e negoziazione consulenziale.',
    },
    lessons: [
      {
        id: 'c1-l1',
        title: 'Módulo 1. Arquitectura de una propuesta comercial de valor',
        duration: '4 h',
        summary: 'Cómo estructurar una oferta clara enfocada en problemas medibles del cliente industrial o de servicios, diferenciando precio, costo total y beneficio operativo.',
        keyPoints: [
          'Diagnóstico inicial del cliente antes de presentar precios.',
          'Redacción de propuestas de una página con alcance, entregables y garantías.',
          'Cálculo de margen bruto y condiciones claras de pago.',
        ],
        exercise: 'Redacta una propuesta comercial breve de 3 bloques (problema, solución, precio y entrega) para un servicio o producto real de tu sector.',
      },
      {
        id: 'c1-l2',
        title: 'Módulo 2. Prospección B2B y gestión de cartera',
        duration: '5 h',
        summary: 'Construcción de listas segmentadas, primeros contactos efectivos por correo y WhatsApp corporativo, y seguimiento disciplinado en etapas.',
        keyPoints: [
          'Definición del perfil de empresa compradora ideal (sector, volumen, país).',
          'Cadencia de 4 contactos de alto valor sin saturar al prospecto.',
          'Registro de oportunidades en etapas: contacto, diagnóstico, cotización y cierre.',
        ],
        exercise: 'Define 5 empresas objetivo de tu región y redacta el mensaje inicial de presentación bajo el sello de tu marca.',
      },
      {
        id: 'c1-l3',
        title: 'Módulo 3. Negociación estratégica y manejo de objeciones',
        duration: '5 h',
        summary: 'Principios de negociación basada en intereses: concesiones equilibradas, alternativas (MAAN) y respuestas técnicas ante objeciones de precio o plazo.',
        keyPoints: [
          'Nunca ceder precio sin ajustar alcance, volumen o forma de pago.',
          'Diferenciar una objeción real (presupuesto) de una falta de confianza.',
          'Cierre por próximos pasos concretos con fecha y responsable.',
        ],
        exercise: 'Enumera las 3 objeciones más frecuentes que recibes al vender y escribe una respuesta profesional basada en valor para cada una.',
      },
      {
        id: 'c1-l4',
        title: 'Módulo 4. Cotizaciones internacionales y términos de entrega',
        duration: '5 h',
        summary: 'Uso práctico de Incoterms básicos (EXW, FOB, CIF, DDP), gestión de riesgo cambiario y documentación comercial de respaldo.',
        keyPoints: [
          'Responsabilidades de flete, seguro y aduana según cada Incoterm.',
          'Componentes de una factura proforma lista para exportación.',
          'Políticas de anticipo, hitos de entrega y saldo contra conocimiento de embarque.',
        ],
        exercise: 'Prepara un esquema de factura proforma indicando moneda, plazo de validez, forma de pago y término de entrega.',
      },
      {
        id: 'c1-l5',
        title: 'Módulo 5. Posventa, retención y alianzas de largo plazo',
        duration: '5 h',
        summary: 'Seguimiento posterior a la entrega para convertir compradores únicos en clientes recurrentes y canales de recomendación.',
        keyPoints: [
          'Encuesta breve de satisfacción a los 7 días de la entrega.',
          'Calendario de recompra y actualización de catálogo.',
          'Contratos marco anuales para clientes corporativos frecuentes.',
        ],
        exercise: 'Diseña una secuencia de 2 mensajes posventa orientada a confirmar conformidad y abrir una segunda operación.',
      },
    ],
  },
  {
    id: 'course-quality',
    code: 'LG-OPEN-204',
    category: 'industry',
    hours: 20,
    level: { es: 'Técnico Especializado', en: 'Specialized Technical', fr: 'Technique Spécialisé', it: 'Tecnico Specializzato' },
    title: {
      es: 'Control de Calidad Industrial, BPM y Auditoría Interna',
      en: 'Industrial Quality Control, GMP & Internal Auditing',
      fr: 'Contrôle Qualité Industriel, BPF & Audit Interne',
      it: 'Controllo Qualità Industriale, GMP e Audit Interno',
    },
    summary: {
      es: 'Estándares operativos para manufactura, empaque y servicios: documentación de procesos, trazabilidad, listas de verificación y acciones correctivas.',
      en: 'Operational standards for manufacturing, packaging, and services: SOPs, traceability, checklists, and corrective actions.',
      fr: 'Normes opérationnelles : procédures, traçabilité, listes de contrôle et actions correctives.',
      it: 'Standard operativi: procedure, tracciabilità, checklist e azioni correttive.',
    },
    lessons: [
      {
        id: 'c2-l1',
        title: 'Módulo 1. Mapa de procesos y puntos críticos de control',
        duration: '5 h',
        summary: 'Identificación de entradas, actividades, controles e indicadores clave en planta o en una operación de servicios.',
        keyPoints: [
          'Clasificación de procesos estratégicos, operativos y de soporte.',
          'Diseño de procedimientos operativos estándar (POE/SOP) claros y medibles.',
          'Establecimiento de criterios de aceptación y rechazo.',
        ],
        exercise: 'Traza los 5 pasos de tu proceso principal y señala dónde puede ocurrir el defecto más costoso.',
      },
      {
        id: 'c2-l2',
        title: 'Módulo 2. Buenas Prácticas de Manufactura (BPM) e higiene',
        duration: '5 h',
        summary: 'Control de áreas, personal, limpieza, almacenamiento y segregación de lotes en industrias de alimentos, cosméticos o bienes de consumo.',
        keyPoints: [
          'Separación entre materia prima, producto en proceso y producto terminado.',
          'Rotación FIFO / FEFO y control de condiciones ambientales.',
          'Registros firmados de limpieza y calibración básica.',
        ],
        exercise: 'Elabora una lista de inspección diaria de 8 puntos aplicables a tu bodega o área operativa.',
      },
      {
        id: 'c2-l3',
        title: 'Módulo 3. Auditorías internas y hallazgos objetivos',
        duration: '5 h',
        summary: 'Planificación, entrevista operativa y documentación imparcial de no conformidades mayores, menores y observaciones.',
        keyPoints: [
          'Reunión de apertura y alcance definido sin sesgos personales.',
          'La evidencia manda: observar, entrevistar y comprobar registros.',
          'Redacción precisa de hallazgos: qué falló, dónde y contra qué requisito.',
        ],
        exercise: 'Simula la redacción de un hallazgo de auditoría con evidencia verificable y requisito incumplido.',
      },
      {
        id: 'c2-l4',
        title: 'Módulo 4. Análisis de causa raíz y mejora continua',
        duration: '5 h',
        summary: 'Aplicación práctica de los 5 Porqués y diagrama causa-efecto para cerrar desviaciones de forma definitiva.',
        keyPoints: [
          'Separar la contención inmediata de la acción correctiva de raíz.',
          'Asignación de responsable, plazo y método de verificación de eficacia.',
          'Preparación del expediente para acreditación ante Lykke Global Certification Board.',
        ],
        exercise: 'Aplica la técnica de los 5 Porqués a un problema real de retraso o defecto reciente.',
      },
    ],
  },
  {
    id: 'course-labeling',
    code: 'LG-OPEN-302',
    category: 'trade',
    hours: 18,
    level: { es: 'Comercial Internacional', en: 'International Trade', fr: 'Commerce International', it: 'Commercio Internazionale' },
    title: {
      es: 'Etiquetado Comercial, Marca Privada y Exportación',
      en: 'Commercial Labeling, Private Branding & Export',
      fr: 'Étiquetage Commercial, Marque Propre & Exportation',
      it: 'Etichettatura Commerciale, Private Label ed Export',
    },
    summary: {
      es: 'Guía práctica basada en el pilar operativo de empaque y comercio exterior: especificaciones técnicas, códigos de lote y presentación internacional.',
      en: 'Practical guide for export packaging, technical specifications, batch codes, and private-label readiness.',
      fr: 'Guide pratique d’emballage export, spécifications techniques et étiquetage en marque propre.',
      it: 'Guida pratica al packaging per export, specifiche tecniche e private label.',
    },
    lessons: [
      {
        id: 'c3-l1',
        title: 'Módulo 1. Elementos obligatorios de una etiqueta de exportación',
        duration: '6 h',
        summary: 'Denominación del producto, peso neto, país de origen, ingredientes o composición, datos del distribuidor y advertencias.',
        keyPoints: [
          'Legibilidad mínima, contraste y tamaño de tipografía en empaque primario y secundario.',
          'Identificación de lote, fecha de elaboración y vencimiento.',
          'Idioma exigido por la jurisdicción de destino.',
        ],
        exercise: 'Audita la etiqueta de un producto comercial local e identifica qué datos faltarían para exportarlo.',
      },
      {
        id: 'c3-l2',
        title: 'Módulo 2. Construcción de marca privada (Private Label)',
        duration: '6 h',
        summary: 'Desde la ficha técnica del proveedor hasta el diseño final de empaque listo para imprenta y distribución minorista.',
        keyPoints: [
          'Control de consistencia visual: paleta, retícula, jerarquía y acabados.',
          'Revisión de archivos de preprensa (CMYK, sangrado y códigos de barras).',
          'Acuerdos claros de propiedad de marca y exclusividad.',
        ],
        exercise: 'Define la ficha de especificaciones de empaque para un producto genérico convertido en marca propia.',
      },
      {
        id: 'c3-l3',
        title: 'Módulo 3. Logística, embalaje de tránsito y comercio exterior',
        duration: '6 h',
        summary: 'Protección de carga, paletizado, lista de empaque (packing list) y coordinación documental en operaciones internacionales.',
        keyPoints: [
          'Etiquetado de caja máster con cantidades, pesos brutos y símbolos de manejo.',
          'Coherencia exacta entre factura comercial, lista de empaque y documento de transporte.',
          'Concepto operativo de tránsito aduanero In-Bond entre mercados extranjeros.',
        ],
        exercise: 'Crea una tabla de packing list de ejemplo con 3 ítems, cajas, peso neto y peso bruto.',
      },
    ],
  },
  {
    id: 'course-digital-sig',
    code: 'LG-OPEN-401',
    category: 'technology',
    hours: 15,
    level: { es: 'General – Ejecutivo', en: 'General – Executive', fr: 'Général – Exécutif', it: 'Generale – Esecutivo' },
    title: {
      es: 'Productividad Digital, Firma Electrónica B2 y Custodia Documental',
      en: 'Digital Productivity, B2 Electronic Signature & Custody',
      fr: 'Productivité Numérique, Signature B2 & Garde Documentaire',
      it: 'Produttività Digitale, Firma B2 e Custodia Documentale',
    },
    summary: {
      es: 'Domina la gestión segura de archivos digitales, verificación mediante códigos QR, huellas SHA-256 y flujos sin papel para tu empresa.',
      en: 'Master secure digital filing, QR verification codes, SHA-256 digests, and paperless corporate workflows.',
      fr: 'Maîtrisez l’archivage numérique, la vérification QR et les flux sans papier.',
      it: 'Padroneggia gestione documentale digitale, verifica QR e flussi paperless.',
    },
    lessons: [
      {
        id: 'c4-l1',
        title: 'Módulo 1. Arquitectura de carpetas y nomenclatura empresarial',
        duration: '5 h',
        summary: 'Organización estandarizada de contratos, expedientes, facturas y actas para localizar cualquier documento en segundos.',
        keyPoints: [
          'Convención de nombres: AAAA-MM-DD_Área_Documento_Versión.',
          'Control de versiones vigentes frente a borradores e históricos.',
          'Copias de respaldo bajo la regla 3-2-1.',
        ],
        exercise: 'Reorganiza una carpeta piloto de 10 archivos aplicando la convención de nombres estándar.',
      },
      {
        id: 'c4-l2',
        title: 'Módulo 2. Firma Electrónica B2 con QR y Firma Avanzada',
        duration: '5 h',
        summary: 'Diferencias prácticas entre firma digital simple, credencial B2 verificable por QR y firma avanzada respaldada con hash criptográfico.',
        keyPoints: [
          'Integridad: cualquier modificación altera la huella SHA-256.',
          'Autenticidad y verificación instantánea escaneando el código QR.',
          'Conservación de evidencias de emisión y fecha.',
        ],
        exercise: 'Genera una firma de prueba en la división firma.lykkeglobal.com y revisa el código QR emitido.',
      },
      {
        id: 'c4-l3',
        title: 'Módulo 3. Confidencialidad y seguridad básica en la nube',
        duration: '5 h',
        summary: 'Protección de credenciales, contraseñas robustas, verificación en dos pasos y cumplimiento de acuerdos de no divulgación.',
        keyPoints: [
          'Permisos mínimos necesarios para colaboradores externos y terceros.',
          'Cifrado y revisión periódica de enlaces compartidos.',
          'Protocolo de confidencialidad institucional (Pacta Sunt Servanda).',
        ],
        exercise: 'Activa autenticación en dos pasos en tus cuentas críticas y documenta una lista de accesos.',
      },
    ],
  },
  {
    id: 'course-leadership',
    code: 'LG-OPEN-502',
    category: 'business',
    hours: 16,
    level: { es: 'Mandos Medios y Ejecutivos', en: 'Middle & Executive', fr: 'Cadres & Dirigeants', it: 'Quadri e Dirigenti' },
    title: {
      es: 'Liderazgo Ejecutivo, Innovación y Habilidades Transversales',
      en: 'Executive Leadership, Innovation & Cross-Functional Skills',
      fr: 'Leadership Exécutif, Innovation & Compétences Transversales',
      it: 'Leadership Esecutiva, Innovazione e Competenze Trasversali',
    },
    summary: {
      es: 'Herramientas prácticas de dirección de equipos, toma de decisiones basada en datos, comunicación ejecutiva y gestión del cambio.',
      en: 'Practical tools for leading teams, data-informed decisions, executive communication, and change management.',
      fr: 'Outils pratiques de direction d’équipe, décision et communication exécutive.',
      it: 'Strumenti pratici per guidare team, decisioni basate sui dati e comunicazione esecutiva.',
    },
    lessons: [
      {
        id: 'c5-l1',
        title: 'Módulo 1. Claridad de metas y tableros de seguimiento',
        duration: '4 h',
        summary: 'Cómo traducir la visión de la empresa en objetivos trimestrales medibles y reuniones de seguimiento breves.',
        keyPoints: [
          'Definir máximo 3 prioridades por área y trimestre.',
          'Indicadores de resultado frente a indicadores de actividad.',
          'Reunión semanal de 30 minutos orientada a destrabar obstáculos.',
        ],
        exercise: 'Escribe 3 metas medibles para los próximos 90 días con responsable y fecha límite.',
      },
      {
        id: 'c5-l2',
        title: 'Módulo 2. Comunicación ejecutiva y resolución de conflictos',
        duration: '6 h',
        summary: 'Presentación estructurada de informes a dirección y manejo constructivo de desacuerdos operativos.',
        keyPoints: [
          'Conclusión primero, datos de respaldo después y solicitud concreta al final.',
          'Separar hechos observables de interpretaciones personales.',
          'Documentar acuerdos por escrito inmediatamente después de cada reunión.',
        ],
        exercise: 'Resume un informe complejo en 5 líneas listas para lectura de gerencia.',
      },
      {
        id: 'c5-l3',
        title: 'Módulo 3. Innovación empresarial aplicada',
        duration: '6 h',
        summary: 'Mejora incremental de servicios, automatización de tareas repetitivas y validación económica de nuevos proyectos.',
        keyPoints: [
          'Probar en pequeño antes de comprometer grandes presupuestos.',
          'Medir ahorro de tiempo o incremento de ingreso en cada piloto.',
          'Integrar proyectos validados como nuevas unidades o subdominios independientes.',
        ],
        exercise: 'Describe un piloto de 30 días para mejorar una tarea clave de tu negocio.',
      },
    ],
  },
  {
    id: 'course-culinary',
    code: 'LG-OPEN-601',
    category: 'trades',
    hours: 18,
    level: { es: 'Oficios y Formación Técnica', en: 'Vocational & Trades', fr: 'Métiers & Technique', it: 'Mestieri e Tecnica' },
    title: {
      es: 'Bases de Cocina Profesional, Costeo y Seguridad Alimentaria',
      en: 'Professional Culinary Basics, Costing & Food Safety',
      fr: 'Bases de Cuisine Professionnelle, Coûts & Sécurité Alimentaire',
      it: 'Basi di Cucina Professionale, Costi e Sicurezza Alimentare',
    },
    summary: {
      es: 'Formación vocacional gratuita ideal para emprender o validar competencias prácticas en gastronomía, panadería y hospitalidad.',
      en: 'Open vocational program designed for hospitality entrepreneurs and culinary competency preparation.',
      fr: 'Programme professionnel gratuit pour la restauration, boulangerie et hôtellerie.',
      it: 'Corso professionale gratuito per gastronomia, panetteria e ospitalità.',
    },
    lessons: [
      {
        id: 'c6-l1',
        title: 'Módulo 1. Inocuidad, temperaturas y contaminación cruzada',
        duration: '6 h',
        summary: 'Control de la zona de peligro térmico, codificación de tablas y almacenamiento correcto en refrigeración.',
        keyPoints: [
          'Zona de peligro entre 5 °C y 60 °C: control de tiempos de exposición.',
          'Almacenamiento vertical seguro: cocidos arriba, crudos abajo.',
          'Lavado correcto de manos y desinfección de superficies.',
        ],
        exercise: 'Elabora el mapa de acomodo de una cámara frigorífica por tipo de alimento.',
      },
      {
        id: 'c6-l2',
        title: 'Módulo 2. Mise en place y eficiencia de brigada',
        duration: '6 h',
        summary: 'Organización de estación, cortes estándar y reducción de mermas durante el servicio.',
        keyPoints: [
          'Plan de producción diaria basado en pronóstico de venta.',
          'Estandarización de porciones y recipientes rotulados.',
          'Reaprovechamiento seguro de recortes en fondos y bases.',
        ],
        exercise: 'Documenta la secuencia de preparación previa para un platillo o producto de panadería.',
      },
      {
        id: 'c6-l3',
        title: 'Módulo 3. Escandallo, recetas estándar y precio de venta',
        duration: '6 h',
        summary: 'Cálculo exacto de costo por porción, porcentaje de merma y fijación rentable de precios de carta.',
        keyPoints: [
          'Costo real = peso bruto × precio unitario considerando rendimiento útil.',
          'Objetivo típico de costo de alimento entre 28 % y 35 %.',
          'Actualización trimestral de fichas de costo ante variación de insumos.',
        ],
        exercise: 'Calcula el costo por porción y precio sugerido de tu receta principal.',
      },
    ],
  },
];
