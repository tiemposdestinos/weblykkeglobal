export interface PaidCourseItem {
  id: string;
  code: string;
  title: string;
  category: string;
  level: string;
  priceUsd: 50 | 100;
  duration: string;
  modules: number;
  summary: string;
  outcomes: string[];
  highlight?: boolean;
}

export interface CefrLevelSpec {
  level: 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';
  band: 'A' | 'B' | 'C';
  name: string;
  priceUsd: 150 | 200;
  sessionsIncluded: string;
  hoursPrep: string;
  listening: string;
  reading: string;
  speaking: string;
  writing: string;
}

export interface EnterpriseDivision {
  id: string;
  shortLabel: string;
  title: string;
  badge: string;
  tagline: string;
  description: string;
  highlights: string[];
  primaryAction: 'Comprar' | 'Adquiere el servicio';
  secondaryAction: string;
}

export const PAID_AUTOMATED_COURSES: PaidCourseItem[] = [
  {
    id: 'occupational-safety',
    code: 'LG-AUTO-SO100',
    title: 'Seguridad Ocupacional y Salud Laboral Industrial',
    category: 'Seguridad Industrial',
    level: 'Especializado',
    priceUsd: 100,
    duration: '40 horas automatizadas',
    modules: 8,
    summary:
      'Programa integral de prevención de riesgos laborales, ergonomía, protocolos de emergencia, señalización técnica y cumplimiento normativo para empresas, plantas y obras.',
    outcomes: [
      'Identificación y matriz de evaluación de riesgos laborales.',
      'Planes de evacuación, brigadas y primeros auxilios operativos.',
      'Auditoría básica de equipo de protección personal (EPP).',
    ],
    highlight: true,
  },
  {
    id: 'quality-iso',
    code: 'LG-AUTO-CAL100',
    title: 'Control de Calidad, Procesos y Estándares Internacionales',
    category: 'Calidad y Operaciones',
    level: 'Avanzado',
    priceUsd: 100,
    duration: '36 horas automatizadas',
    modules: 7,
    summary:
      'Estandarización de procesos, auditorías internas, indicadores KPI y preparación documental para certificaciones bajo el sello Lykke Veritas International Board.',
    outcomes: [
      'Mapeo de procesos operativos y prevención de no conformidades.',
      'Construcción de tableros KPI de calidad y servicio.',
      'Documentación lista para evaluación internacional.',
    ],
  },
  {
    id: 'logistics-supply',
    code: 'LG-AUTO-LOG100',
    title: 'Logística Internacional, Comercio y Cadena de Suministro',
    category: 'Comercio Global',
    level: 'Especializado',
    priceUsd: 100,
    duration: '38 horas automatizadas',
    modules: 7,
    summary:
      'Gestión de importaciones, exportaciones, Incoterms, inventarios, aduanas y coordinación multimodal para operaciones comerciales internacionales.',
    outcomes: [
      'Optimización de costos de flete y tiempos de entrega.',
      'Aplicación práctica de contratos y documentos aduaneros.',
      'Control de inventarios y trazabilidad de pedidos.',
    ],
  },
  {
    id: 'business-admin',
    code: 'LG-AUTO-NEG50',
    title: 'Gestión Empresarial, Finanzas Prácticas y Rentabilidad',
    category: 'Escuela de Negocios',
    level: 'Esencial',
    priceUsd: 50,
    duration: '20 horas automatizadas',
    modules: 5,
    summary:
      'Domina presupuestos, flujo de caja, costeo de productos y toma de decisiones gerenciales para emprendedores, gerentes y equipos administrativos.',
    outcomes: [
      'Cálculo exacto de márgenes y punto de equilibrio.',
      'Control financiero mensual para pymes y comercios.',
      'Planificación estratégica orientada a resultados.',
    ],
  },
  {
    id: 'digital-marketing',
    code: 'LG-AUTO-MKT50',
    title: 'Marketing Digital, Ventas Consultivas y Embudo Comercial',
    category: 'Comercial y Ventas',
    level: 'Esencial',
    priceUsd: 50,
    duration: '22 horas automatizadas',
    modules: 5,
    summary:
      'Estrategias modernas de posicionamiento digital, pauta publicitaria, automatización de seguimiento y cierre de ventas por WhatsApp y correo.',
    outcomes: [
      'Diseño de campañas de captación con presupuesto medible.',
      'Guiones de venta consultiva y fidelización de clientes.',
      'Medición de retorno de inversión comercial.',
    ],
  },
  {
    id: 'executive-leadership',
    code: 'LG-AUTO-LID50',
    title: 'Liderazgo Ejecutivo, Productividad y Gestión de Equipos',
    category: 'Habilidades Directivas',
    level: 'Esencial',
    priceUsd: 50,
    duration: '18 horas automatizadas',
    modules: 4,
    summary:
      'Formación práctica en comunicación asertiva, resolución de conflictos, delegación efectiva y dirección de equipos presenciales y remotos.',
    outcomes: [
      'Conducción de reuniones ejecutivas orientadas a acuerdos.',
      'Evaluación de desempeño y motivación de talento.',
      'Gestión eficaz del tiempo y prioridades críticas.',
    ],
  },
];

export const VERITAS_CEFR_LEVELS: CefrLevelSpec[] = [
  {
    level: 'A1',
    band: 'A',
    name: 'Acceso / Beginner',
    priceUsd: 150,
    sessionsIncluded: '2 sesiones con docente virtual (opcional)',
    hoursPrep: '60 – 90 h',
    listening: 'Comprende expresiones cotidianas básicas y presentaciones personales lentas y claras.',
    reading: 'Identifica palabras clave, avisos, menús y frases muy simples en formularios y carteles.',
    speaking: 'Interactúa de forma sencilla con saludos, datos personales y preguntas directas.',
    writing: 'Completa registros, mensajes breves y notas simples con información básica.',
  },
  {
    level: 'A2',
    band: 'A',
    name: 'Plataforma / Elementary',
    priceUsd: 150,
    sessionsIncluded: '2 sesiones con docente virtual (opcional)',
    hoursPrep: '120 – 150 h',
    listening: 'Capta la idea general en conversaciones cotidianas sobre compras, trabajo y viajes.',
    reading: 'Lee correos cortos, catálogos, horarios e instrucciones sencillas del entorno laboral.',
    speaking: 'Describe rutinas, tareas previas y necesidades inmediatas con frases directas.',
    writing: 'Redacta mensajes, confirmaciones y notas breves sobre temas frecuentes.',
  },
  {
    level: 'B1',
    band: 'B',
    name: 'Umbral / Intermediate',
    priceUsd: 150,
    sessionsIncluded: '3 sesiones con docente virtual (opcional)',
    hoursPrep: '200 – 250 h',
    listening: 'Comprende los puntos principales de reuniones claras, noticias y capacitaciones estándar.',
    reading: 'Interpreta artículos, procedimientos internos y correspondencia comercial habitual.',
    speaking: 'Se desenvuelve en viajes, entrevistas laborales básicas y explicación de planes.',
    writing: 'Elabora textos coherentes, reportes simples e informes de actividades.',
  },
  {
    level: 'B2',
    band: 'B',
    name: 'Avanzado / Upper Intermediate',
    priceUsd: 200,
    sessionsIncluded: '4 sesiones con docente virtual (opcional)',
    hoursPrep: '320 – 400 h',
    listening: 'Sigue presentaciones técnicas, debates profesionales y llamadas internacionales fluidas.',
    reading: 'Analiza contratos base, informes de mercado y documentación especializada de su industria.',
    speaking: 'Argumenta posturas con fluidez y espontaneidad ante clientes y equipos bilingües.',
    writing: 'Redacta propuestas comerciales, análisis estructurados y correos ejecutivos claros.',
  },
  {
    level: 'C1',
    band: 'C',
    name: 'Dominio Operativo / Advanced',
    priceUsd: 200,
    sessionsIncluded: '5 sesiones con docente virtual (opcional)',
    hoursPrep: '500 – 650 h',
    listening: 'Comprende discursos extensos, matices implícitos y negociaciones de alto nivel.',
    reading: 'Evalúa textos extensos, normativa internacional, literatura técnica y ensayos complejos.',
    speaking: 'Expone ideas complejas con precisión léxica en conferencias, comités y gerencia.',
    writing: 'Produce informes ejecutivos, políticas corporativas y artículos con cohesión avanzada.',
  },
  {
    level: 'C2',
    band: 'C',
    name: 'Maestría / Proficient',
    priceUsd: 200,
    sessionsIncluded: '6 sesiones con docente virtual (opcional)',
    hoursPrep: '750+ h',
    listening: 'Comprensión íntegra sin esfuerzo de cualquier variedad hablada a velocidad natural.',
    reading: 'Analiza y sintetiza fuentes jurídicas, académicas y científicas con total exactitud.',
    speaking: 'Se expresa con naturalidad, matices retóricos y dominio absoluto en contextos críticos.',
    writing: 'Redacta documentos de máximo rigor editorial, académico y diplomático.',
  },
];

export const ENTERPRISE_DIVISIONS: EnterpriseDivision[] = [
  {
    id: 'software_project',
    shortLabel: 'Proyecto Software',
    title: 'Proyecto Software · Ingeniería y Soluciones a la Medida',
    badge: 'Tecnología Corporativa',
    tagline: 'Transformamos procesos complejos en plataformas digitales rentables y escalables.',
    description:
      'Diseñamos, desarrollamos e implementamos sistemas web, portales educativos, herramientas administrativas, verificación QR y automatización operativa adaptados al crecimiento real de tu organización.',
    highlights: [
      'Arquitectura modular lista para operar en múltiples países e idiomas.',
      'Paneles ejecutivos, control de usuarios, pagos y reportes en tiempo real.',
      'Acompañamiento técnico desde la idea hasta el despliegue en la nube.',
    ],
    primaryAction: 'Adquiere el servicio',
    secondaryAction: 'Añade alianza comercial para tu negocio',
  },
  {
    id: 'software_alliances',
    shortLabel: 'Alianzas de Software',
    title: 'Alianzas de Software con Otras Instituciones',
    badge: 'Integración B2B',
    tagline: 'Suma potencia tecnológica internacional a tu institución sin comenzar desde cero.',
    description:
      'Establecemos acuerdos estratégicos con universidades, cámaras de comercio, colegios y firmas consultoras para co-desarrollar, integrar o distribuir soluciones de software bajo modelo de beneficio compartido.',
    highlights: [
      'Integración rápida con registros académicos, CRM y sistemas contables.',
      'Condiciones preferenciales para instituciones aliadas y redes de centros.',
      'Soporte conjunto y respaldo técnico continuo.',
    ],
    primaryAction: 'Adquiere el servicio',
    secondaryAction: 'Añade alianza comercial para tu negocio',
  },
  {
    id: 'platform_licensing',
    shortLabel: 'Adquisición Plataforma Educativa',
    title: 'Adquisición de la Plataforma Educativa para Otras Instituciones',
    badge: 'White-Label Institucional',
    tagline: 'Tu propia universidad o academia virtual en línea, lista con tu marca y tus cursos.',
    description:
      'Adquiere el uso oficial de la plataforma educativa Lykke Global configurada con el logotipo, identidad visual, aulas virtuales, exámenes y sistema de certificados verificables por código QR de tu institución.',
    highlights: [
      'Implementación ágil con subdominio o dominio propio.',
      'Soporte para cursos automatizados, clases en vivo y evaluaciones.',
      'Certificación digital verificable integrada desde el primer día.',
    ],
    primaryAction: 'Comprar',
    secondaryAction: 'Añade alianza comercial para tu negocio',
  },
  {
    id: 'editorial',
    shortLabel: 'División Editorial',
    title: 'División Editorial · Publicaciones, Libros y Contenidos',
    badge: 'Editorial Internacional',
    tagline: 'Convertimos tu conocimiento, manuales e investigaciones en publicaciones con autoridad global.',
    description:
      'Edición, diagramación, diseño de portadas, producción de manuales técnicos, revistas corporativas, libros digitales y materiales didácticos para autores, instituciones y empresas.',
    highlights: [
      'Edición profesional de libros técnicos, empresariales y educativos.',
      'Publicación en formatos digitales e impresos de alta calidad.',
      'Catálogo corporativo y distribución para redes académicas.',
    ],
    primaryAction: 'Adquiere el servicio',
    secondaryAction: 'Añade alianza comercial para tu negocio',
  },
  {
    id: 'marketing',
    shortLabel: 'Publicidad y Marketing',
    title: 'División de Publicidad y Marketing Estratégico',
    badge: 'Crecimiento Comercial',
    tagline: 'Hacemos que tu marca destaque, genere confianza y convierta prospectos en clientes reales.',
    description:
      'Campañas digitales internacionales, identidad corporativa, posicionamiento comercial, creación de contenido persuasivo, landing pages de conversión y gestión estratégica de marca.',
    highlights: [
      'Estrategia integral orientada a ventas y posicionamiento internacional.',
      'Producción creativa para redes sociales, web y material corporativo.',
      'Embudos comerciales conectados con WhatsApp y correo de respuesta.',
    ],
    primaryAction: 'Adquiere el servicio',
    secondaryAction: 'Añade alianza comercial para tu negocio',
  },
  {
    id: 'religious',
    shortLabel: 'Productos Religiosos',
    title: 'División de Productos Religiosos',
    badge: 'Catálogo Especializado',
    tagline: 'Artículos con valor simbólico, respeto y presentación cuidada para comunidades y comercios.',
    description:
      'Distribución y comercialización de artículos religiosos, ediciones conmemorativas, textos devocionales, regalos institucionales y suministros para parroquias, organizaciones y distribuidores.',
    highlights: [
      'Líneas seleccionadas para venta al detalle y pedidos institucionales.',
      'Empaques de presentación especial para eventos y conmemoraciones.',
      'Oportunidad de distribución regional para comercios asociados.',
    ],
    primaryAction: 'Comprar',
    secondaryAction: 'Añade alianza comercial para tu negocio',
  },
  {
    id: 'essentials',
    shortLabel: 'Productos Essentials',
    title: 'División de Productos Essentials Lykke Global',
    badge: 'Consumo y Suministros',
    tagline: 'Productos esenciales de calidad confiable para el hogar, oficina y abastecimiento empresarial.',
    description:
      'Selección estratégica de artículos de uso diario, suministros corporativos, paquetes ejecutivos y líneas de marca propia orientadas a resolver necesidades reales con excelente relación calidad-precio.',
    highlights: [
      'Abastecimiento para oficinas, centros educativos y clientes finales.',
      'Pedidos individuales, por volumen o convenios de suministro periódico.',
      'Respaldo comercial directo de Lykke Global Group.',
    ],
    primaryAction: 'Comprar',
    secondaryAction: 'Añade alianza comercial para tu negocio',
  },
  {
    id: 'it',
    shortLabel: 'División de IT',
    title: 'División de IT Lykke Global · Infraestructura y Soporte',
    badge: 'Tecnología y Ciberseguridad',
    tagline: 'Estabilidad digital, dominios, seguridad y soporte técnico para que tu negocio nunca se detenga.',
    description:
      'Administración de dominios, correos corporativos, nube, ciberseguridad básica, soporte técnico remoto, integración de herramientas digitales y consultoría tecnológica para empresas en crecimiento.',
    highlights: [
      'Configuración segura de dominios, SSL, DNS y plataformas web.',
      'Soporte preventivo y correctivo para equipos y oficinas remotas.',
      'Estandarización tecnológica para expansión internacional.',
    ],
    primaryAction: 'Adquiere el servicio',
    secondaryAction: 'Añade alianza comercial para tu negocio',
  },
  {
    id: 'outsourcing',
    shortLabel: 'Outsourcing',
    title: 'División de Outsourcing · Talento y Operación Externa',
    badge: 'Eficiencia Operativa',
    tagline: 'Escala tu equipo con especialistas confiables reduciendo costos fijos y tiempos de contratación.',
    description:
      'Delegación de funciones administrativas, atención al cliente, soporte operativo, gestión documental, diseño y back-office con equipos capacitados bajo estándares de desempeño.',
    highlights: [
      'Talento bilingüe e internacional listo para integrarse a tu operación.',
      'Planes flexibles adaptados a startups, pymes y corporativos.',
      'Seguimiento continuo por metas y niveles de servicio.',
    ],
    primaryAction: 'Adquiere el servicio',
    secondaryAction: 'Añade alianza comercial para tu negocio',
  },
  {
    id: 'third_party',
    shortLabel: 'Servicios Tercerizados',
    title: 'División de Servicios Tercerizados',
    badge: 'Gestión Delegada',
    tagline: 'Enfócate en hacer crecer tus ingresos mientras nosotros coordinamos tus procesos clave.',
    description:
      'Coordinación integral de servicios tercerizados en logística administrativa, cobranza preventiva, soporte técnico, compras, control de proveedores y proyectos temporales de alto impacto.',
    highlights: [
      'Reducción de carga operativa y mayor agilidad administrativa.',
      'Contratos claros con entregables y reportes periódicos.',
      'Flexibilidad para ampliar o ajustar alcance según tu temporada.',
    ],
    primaryAction: 'Adquiere el servicio',
    secondaryAction: 'Añade alianza comercial para tu negocio',
  },
  {
    id: 'intermediary',
    shortLabel: 'Intermediario Comercial',
    title: 'División de Intermediario Comercial y de Negocios',
    badge: 'Brokerage & Deals',
    tagline: 'Conectamos oportunidades reales entre compradores, inversionistas y proveedores confiables.',
    description:
      'Facilitación y enlace comercial en operaciones internacionales, alianzas empresariales, proveeduría estratégica, representación de marcas y negociación de proyectos B2B con enfoque ético y confidencial.',
    highlights: [
      'Búsqueda y validación comercial de socios y proveedores estratégicos.',
      'Acompañamiento en estructuración de acuerdos comerciales.',
      'Red multicultural de contactos en América y Europa.',
    ],
    primaryAction: 'Adquiere el servicio',
    secondaryAction: 'Añade alianza comercial para tu negocio',
  },
];
