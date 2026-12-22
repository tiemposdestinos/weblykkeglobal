import type { Lang } from '../types/lykke';

export interface OperatingPillar {
  clause: string;
  title: string;
  summary: string;
  scope: string;
}

export interface GovernanceClause {
  section: string;
  title: string;
  body: string;
}

export interface TranslationBundle {
  groupTerm: string;
  legalEntity: string;
  custodianLine: string;
  nav: {
    divisions: string;
    academy: string;
    credentials: string;
    subdomains: string;
    legal: string;
    addProject: string;
  };
  hero: {
    utilityPrefix: string;
    utilityDomain: string;
    headline: string;
    subheadline: string;
    primaryCta: string;
    secondaryCta: string;
    imageCaption: string;
  };
  metrics: Array<{ value: string; label: string; context: string }>;
  education: {
    kicker: string;
    title: string;
    lead: string;
    broadDescription: string;
    enterCampus: string;
    languageLinkTitle: string;
    languageLinkBody: string;
    languageLinkCta: string;
    tracks: Array<{
      index: string;
      title: string;
      mode: string;
      description: string;
      items: string[];
    }>;
  };
  equivalency: {
    kicker: string;
    headline: string;
    subline: string;
    body: string;
    levelsTitle: string;
    levels: Array<{ name: string; detail: string }>;
    globalGuarantees: string[];
    cta: string;
    modalTitle: string;
    modalSubtitle: string;
  };
  divisions: {
    kicker: string;
    title: string;
    subtitle: string;
    signature: {
      domain: string;
      title: string;
      summary: string;
      definitions: Array<{ term: string; text: string }>;
      cta: string;
    };
    certification: {
      domain: string;
      title: string;
      summary: string;
      definitionTitle: string;
      definitionBody: string;
      verifyTitle: string;
      verifyPlaceholder: string;
      verifyButton: string;
      verifyNotFound: string;
      cta: string;
    };
    editorial: {
      domain: string;
      title: string;
      summary: string;
      services: string[];
      cta: string;
    };
  };
  ecosystem: {
    kicker: string;
    title: string;
    subtitle: string;
    tabs: {
      all: string;
      active: string;
      development: string;
      forSale: string;
    };
    addButton: string;
    holdingBadge: string;
    independentNote: string;
    openSite: string;
    inquire: string;
    priceLabel: string;
    leaseLabel: string;
    emptyState: string;
    removeCustom: string;
    toggleAttribution: string;
  };
  agreement: {
    kicker: string;
    title: string;
    subtitle: string;
    pillarsHeading: string;
    governanceHeading: string;
    pillars: OperatingPillar[];
    governance: GovernanceClause[];
  };
  footer: {
    statement: string;
    registry: string;
    columns: {
      divisions: string;
      ecosystem: string;
      governance: string;
    };
    copyright: string;
  };
  modals: {
    close: string;
    submit: string;
    cancel: string;
    successTitle: string;
  };
}

export const TRANSLATIONS: Record<Lang, TranslationBundle> = {
  es: {
    groupTerm: 'Grupo Empresarial Multisectorial',
    legalEntity: 'Lykke Global Professional Studio Training & Services Group LLC',
    custodianLine: 'Custodian under the State of New Mexico, EEUU · Foreign-Owned U.S. Disregarded Entity',
    nav: {
      divisions: 'Divisiones',
      academy: 'Academia',
      credentials: 'Credenciales',
      subdomains: 'Subdominios',
      legal: 'Marco Legal',
      addProject: 'Añadir Proyecto',
    },
    hero: {
      utilityPrefix: 'Entidad titular',
      utilityDomain: 'lykkeglobal.com · Dominio Principal',
      headline: 'Grupo multisectorial de formación, certificación y proyectos globales',
      subheadline:
        'Estructura matriz de Lykke Global Professional Studio Training & Services Group LLC, constituida bajo las leyes de New Mexico, EEUU. Un ecosistema modular que articula capacitación internacional, firma electrónica B2 con QR, certificación de calidad, editorial y subdominios independientes para nuevos negocios.',
      primaryCta: 'Entrar a la Plataforma Educativa',
      secondaryCta: 'Explorar Subdominios',
      imageCaption: 'Sede conceptual del ecosistema corporativo · Operaciones internacionales fuera de los Estados Unidos',
    },
    metrics: [
      {
        value: '4 Idiomas',
        label: 'Cobertura Institucional',
        context: 'Español, Inglés, Francés e Italiano',
      },
      {
        value: '8 Pilares',
        label: 'Acuerdo de Operaciones',
        context: 'Sección 1.2 (n) hasta (u)',
      },
      {
        value: 'B2 · SHA-256',
        label: 'Firma Electrónica y QR',
        context: 'Custodia y verificación instantánea',
      },
      {
        value: 'Subdominios',
        label: 'Arquitectura Modular',
        context: 'Activos propios, nuevos y en venta',
      },
    ],
    education: {
      kicker: 'Ecosistema Educativo y Técnico',
      title: 'Plataforma multidisciplinaria de entrenamiento técnico, empresarial y digital',
      lead: 'Tres modalidades complementarias dentro de nuestra propia plataforma educativa para impulsar perfiles operativos, técnicos, comerciales y ejecutivos.',
      broadDescription:
        'Brindamos capacitación especializada en diversas áreas del desarrollo profesional, la gestión comercial, la tecnología y los oficios modernos. A través de metodologías prácticas, otorgamos certificados de competencias que respaldan el conocimiento técnico y la capacidad de ejecución en el entorno laboral. Credenciales con respaldo internacional, opción a título homologado y opción con apostilla, válida a nivel mundial. Es tu oportunidad para que con nosotros alcances el éxito y emprendas el camino al crecimiento económico y humano.',
      enterCampus: 'Ingresar a campus.lykkeglobalgroup.com',
      languageLinkTitle: 'Academia Internacional de Lenguas',
      languageLinkBody:
        'Un subdominio independiente dedicado al dominio profesional del español, inglés, francés e italiano para comercio, industria y liderazgo ejecutivo.',
      languageLinkCta: 'Ir a idiomas.lykkeglobal.com',
      tracks: [
        {
          index: '01',
          title: 'Cursos Técnicos Especializados Automatizados',
          mode: 'Autogestionado · Comercial, Profesional e Industrial',
          description:
            'Programas asincrónicos de ejecución práctica en gestión comercial, operaciones industriales, negocios modernos, productividad y herramientas digitales.',
          items: [
            'Acceso continuo desde cualquier jurisdicción fuera de EE. UU.',
            'Evaluaciones prácticas de competencia comercial e industrial',
            'Certificado verificable con respaldo institucional',
          ],
        },
        {
          index: '02',
          title: 'Cursos en Línea Personalizados',
          mode: 'Tutoría 1 a 1 · En Vivo',
          description:
            'Rutas de formación diseñadas a la medida de cada profesional o empresa, con mentoría directa, resolución de casos reales y seguimiento ejecutivo.',
          items: [
            'Plan temático adaptado al cargo y sector productivo',
            'Acompañamiento personalizado en horarios flexibles',
            'Retroalimentación aplicada a proyectos laborales activos',
          ],
        },
        {
          index: '03',
          title: 'Carreras y Cursos del Plan Normal',
          mode: 'Estructura Regular · Por Ciclos',
          description:
            'Programas continuos organizados por módulos progresivos que desarrollan competencias integrales en comercio, administración, oficios técnicos e innovación empresarial.',
          items: [
            'Calendario académico regular y progresión por niveles',
            'Prácticas guiadas en entornos comerciales y de producción',
            'Opción de respaldo internacional, homologación y apostilla',
          ],
        },
      ],
    },
    equivalency: {
      kicker: 'Reconocimiento de Experiencia y Estudios',
      headline: '¿No lograste graduarte? Cumple ahora tu meta y obtén una credencial',
      subline: 'Estudio de equivalencias y análisis técnico de tu trayectoria laboral y académica.',
      body:
        'Tu experiencia, tus conocimientos adquiridos en la práctica y tus estudios no finalizados tienen valor real. Realizamos un estudio técnico, análisis de equivalencias y evaluación de competencias para que optes a una credencial técnica de capacitación, productividad y especialidad en las ramas del sector productivo, industrial, comercial y ejecutivo.',
      levelsTitle: 'Niveles y especialidades evaluables',
      levels: [
        {
          name: 'Nivel Operativo y Oficios',
          detail: 'Especialidades técnicas, cocina profesional, panadería, paisajismo, mantenimiento y producción.',
        },
        {
          name: 'Nivel Medio y Supervisión',
          detail: 'Gestión comercial, control de calidad, logística, operaciones de planta y productividad.',
        },
        {
          name: 'Nivel Ejecutivo y Liderazgo',
          detail: 'Dirección de negocios industriales, comercio exterior, estrategia e innovación empresarial.',
        },
        {
          name: 'Habilidades Transversales',
          detail: 'Desarrollo profesional, comunicación ejecutiva, transformación digital y gestión de equipos.',
        },
      ],
      globalGuarantees: [
        'Certificado de competencias con respaldo internacional',
        'Opción a título homologado según convenio aplicable',
        'Opción con apostilla para validez internacional',
        'Evaluación documental privada conforme a Sec. 1.2 (q) y (r)',
      ],
      cta: 'Solicitar Estudio de Equivalencia',
      modalTitle: 'Solicitud de Evaluación y Equivalencia',
      modalSubtitle: 'Cuéntanos tu experiencia y estudios no finalizados para preparar un dictamen técnico preliminar.',
    },
    divisions: {
      kicker: 'Divisiones Operativas',
      title: 'Infraestructura institucional de confianza, acreditación y comunicación',
      subtitle:
        'Además del campus educativo, Lykke Global opera divisiones especializadas accesibles desde su propio subdominio independiente.',
      signature: {
        domain: 'firma.lykkeglobal.com',
        title: 'Firma Electrónica y Custodia Digital',
        summary:
          'Adquisición en línea de forma automatizada o atendida, con resguardo y respaldo criptográfico de tu Firma Electrónica B2 con código QR y Firma Electrónica Avanzada.',
        definitions: [
          {
            term: 'Firma Electrónica B2 con Código QR',
            text: 'Credencial de firma digital ágil vinculada a un código QR único verificable en línea, ideal para constancias, autorizaciones comerciales, certificados y validación rápida de identidad.',
          },
          {
            term: 'Firma Electrónica Avanzada',
            text: 'Mecanismo criptográfico con huella digital SHA-256 que garantiza integridad del documento, vinculación exclusiva al titular, trazabilidad temporal y principio de no repudio.',
          },
          {
            term: 'Custodia y Respaldo Electrónico',
            text: 'Conservación estructurada de evidencias de emisión, vigencia y códigos de verificación para respaldar operaciones comerciales, contratos privados y acreditaciones.',
          },
        ],
        cta: 'Abrir Laboratorio de Firma B2',
      },
      certification: {
        domain: 'certification.lykkeglobal.com',
        title: 'Lykke Global Certification Board',
        summary:
          'Entidad certificadora de calidad orientada a empresas, industrias e instituciones que buscan prestigio y acreditación internacional bajo nuestro sello.',
        definitionTitle: '¿Qué es una Certificadora de Calidad?',
        definitionBody:
          'Es un organismo independiente que audita, evalúa y verifica que los procesos, productos, servicios y sistemas operativos de una organización cumplen estándares rigurosos de consistencia, mejora continua y desempeño técnico. Contar con nuestro sello fortalece la confianza de clientes, socios comerciales y mercados internacionales.',
        verifyTitle: 'Verificar Certificado Empresarial',
        verifyPlaceholder: 'Ej. LGCB-2026-0148',
        verifyButton: 'Verificar',
        verifyNotFound: 'No se encontró un certificado con ese código. Prueba con LGCB-2026-0148.',
        cta: 'Abrir Subdominio Certificadora',
      },
      editorial: {
        domain: 'editorial.lykkeglobal.com',
        title: 'División Editorial, Prensa y Publicidad',
        summary:
          'Agencia de publicidad y marketing integral, casa editorial internacional, medios impresos y digitales, y producción periodística y audiovisual.',
        services: [
          'Agencia integral de publicidad, branding, relaciones públicas y marketing digital o tradicional.',
          'Casa editorial para edición, impresión, maquetación digital y comercialización de libros y obras académicas.',
          'Dirección y publicación de revistas, periódicos digitales, journals y portales informativos.',
          'Producción, difusión y distribución de noticias, reportajes multimedia y contenidos audiovisuales.',
        ],
        cta: 'Explorar División Editorial',
      },
    },
    ecosystem: {
      kicker: 'Ecosistema de Subdominios y Proyectos',
      title: 'Un dominio matriz, múltiples sitios independientes',
      subtitle:
        'Cada proyecto puede operar en su propio subdominio bajo el paraguas corporativo de Lykke Global, o reservarse como activo comercial para licencia o venta.',
      tabs: {
        all: 'Todos',
        active: 'Activos',
        development: 'En Desarrollo',
        forSale: 'En Venta',
      },
      addButton: 'Añadir Nuevo Proyecto',
      holdingBadge: 'Pertenece a Lykke Global Group LLC · New Mexico, EEUU',
      independentNote: 'Subdominio independiente disponible para licencia o adquisición comercial',
      openSite: 'Entrar al Subsitio',
      inquire: 'Solicitar Adquisición',
      priceLabel: 'Licencia Exclusiva',
      leaseLabel: 'Plan anual',
      emptyState: 'No hay proyectos en esta categoría todavía. Crea el primero desde Añadir Proyecto.',
      removeCustom: 'Eliminar',
      toggleAttribution: 'Mostrar pertenencia LLC',
    },
    agreement: {
      kicker: 'Acuerdo de Operaciones y Gobernanza',
      title: 'Pilares operativos adicionales y estructura jurídica',
      subtitle:
        'Resumen fiel de las funciones autorizadas en la Sección 1.2 (n)–(u) y principios rectores de las Secciones 1.3 a 1.9 de Lykke Global Professional Studio Training & Services Group LLC.',
      pillarsHeading: 'Unidades y Actividades Autorizadas (Sección 1.2)',
      governanceHeading: 'Disposiciones Legales y Fiscales (Secciones 1.3 – 1.9)',
      pillars: [
        {
          clause: '1.2 (n)',
          title: 'Etiquetado, Marca Privada y Empaque en el Extranjero',
          summary:
            'Diseño, creación, impresión y colocación de etiquetas comerciales, marcas, especificaciones nutricionales o técnicas, etiquetas de cumplimiento y empaque de marca privada.',
          scope: 'Alimentos, productos agrícolas, textiles, ferretería y mercancía general · Ejecutado exclusivamente fuera de EE. UU.',
        },
        {
          clause: '1.2 (o)',
          title: 'Comercio Exterior de Vehículos y Mercancías con Tránsito In-Bond',
          summary:
            'Adquisición de vehículos motorizados, maquinaria y mercancías en Canadá, Europa y otros países para reventa y entrega directa en Guatemala y mercados extranjeros.',
          scope: 'Tránsito aduanero U.S. Customs In-Bond sin ingreso al comercio doméstico · Renta de fuente extranjera (IRC § 862).',
        },
        {
          clause: '1.2 (p)',
          title: 'Turismo Internacional, Concierge y Corretaje en el Exterior',
          summary:
            'Coordinación turística, asesoría hotelera, concierge de viajes e intermediación comercial o inmobiliaria sobre activos ubicados fuera de EE. UU.',
          scope: 'Propiedades y servicios ubicados en Guatemala y otros países · Comercializable a clientes globales.',
        },
        {
          clause: '1.2 (q)',
          title: 'Certificaciones Vocacionales y Comerciales Remotas Globales',
          summary:
            'Diseño, administración y emisión digital de programas de formación, evaluaciones prácticas y credenciales privadas de oficios (culinaria, panadería, paisajismo, técnica y comercio).',
          scope: 'Operado remotamente fuera de EE. UU. como credenciales privadas ajenas a títulos universitarios estatales de EE. UU.',
        },
        {
          clause: '1.2 (r)',
          title: 'Certificaciones Presenciales y Remotas en Jurisdicciones Extranjeras',
          summary:
            'Organización y ejecución física de talleres presenciales, evaluaciones prácticas y certificaciones privadas comerciales y técnicas en el exterior.',
          scope: 'Guatemala, África y mercados internacionales bajo estándares operativos locales fuera de la jurisdicción estadounidense.',
        },
        {
          clause: '1.2 (s)',
          title: 'Ponencias, Simposios y Ceremonias de Entrega de Credenciales',
          summary:
            'Participación en conferencias, simposios académicos o comerciales y organización ocasional de ceremonias de graduación o entrega protocolaria en EE. UU., Canadá y el extranjero.',
          scope: 'Actividades promocionales y ceremoniales temporales sin sucursal comercial ni campus permanente en el país anfitrión.',
        },
        {
          clause: '1.2 (t)',
          title: 'Plataformas de Educación Básica y Secundaria en el Exterior',
          summary:
            'Gestión, alojamiento y soporte tecnológico de plataformas educativas y programas no universitarios (básicos, diversificado y equivalentes) para estudiantes fuera de EE. UU.',
          scope: 'Operado exclusivamente bajo marcos educativos extranjeros sin emisión de diplomas acreditados en EE. UU.',
        },
        {
          clause: '1.2 (u)',
          title: 'Agencia de Publicidad, Editorial, Medios y Producción de Noticias',
          summary:
            'Publicidad, branding, RR. PP., casa editorial de libros y revistas, periódicos impresos y digitales, portales informativos y cobertura multimedia y periodística.',
          scope: 'Propiedad intelectual, derechos de autor y cabeceras regidos por las Secciones 6.2 y 7.1.',
        },
      ],
      governance: [
        {
          section: '1.3',
          title: 'Facultades de la Sociedad',
          body: 'Plena capacidad jurídica bajo la New Mexico Limited Liability Company Act para celebrar contratos, adquirir activos, establecer sucursales administrativas fuera de EE. UU. y ejecutar las actividades de la Sección 1.2.',
        },
        {
          section: '1.4 – 1.5',
          title: 'Domicilio Principal y Agente Registrado',
          body: 'El domicilio operativo principal puede ubicarse dentro o fuera de New Mexico o de los Estados Unidos según determine la administración. La oficina y el agente registrado en New Mexico se mantienen conforme al Acta de Constitución.',
        },
        {
          section: '1.6',
          title: 'Duración Perpetua',
          body: 'La vigencia de la sociedad es perpetua, salvo disolución conforme al Acuerdo de Operaciones o la legislación aplicable del Estado de New Mexico.',
        },
        {
          section: '1.7',
          title: 'Clasificación Fiscal (Disregarded Entity)',
          body: 'Mientras pertenezca en un 100 % al miembro fundador, tributa como Foreign-Owned U.S. Disregarded Entity conforme a Treasury Regulation § 301.7701-3. Transita a sociedad (Subchapter K) únicamente al consolidarse unidades Clase A en un segundo socio reconocido.',
        },
        {
          section: '1.8',
          title: 'Confidencialidad y Adhesión (Pacta Sunt Servanda)',
          body: 'Toda idea, metodología, software, lista de clientes y propiedad intelectual es estrictamente confidencial de forma indefinida. Colaboradores externos, asesores y participantes adhieren expresa o tácitamente por conducta a las obligaciones de no divulgación y no réplica.',
        },
        {
          section: '1.9',
          title: 'Transición Automática a Múltiples Miembros',
          body: 'Prevé la transición automática (Springing Multi-Member) conforme a las reglas de sucesión, mayoría de edad o conversión de unidades patrimoniales establecidas en el Acuerdo de Operaciones.',
        },
      ],
    },
    footer: {
      statement: 'Lykke Global Professional Studio Training & Services Group LLC',
      registry: 'Organizada bajo la New Mexico Limited Liability Company Act · Estados Unidos de América',
      columns: {
        divisions: 'Divisiones',
        ecosystem: 'Ecosistema',
        governance: 'Gobernanza',
      },
      copyright: '© 2026 Lykke Global Professional Studio Training & Services Group LLC. Todos los derechos reservados.',
    },
    modals: {
      close: 'Cerrar',
      submit: 'Enviar Solicitud',
      cancel: 'Cancelar',
      successTitle: 'Registro completado',
    },
  },
  en: {
    groupTerm: 'Multisector Holding Group',
    legalEntity: 'Lykke Global Professional Studio Training & Services Group LLC',
    custodianLine: 'Custodian under the State of New Mexico, USA · Foreign-Owned U.S. Disregarded Entity',
    nav: {
      divisions: 'Divisions',
      academy: 'Academy',
      credentials: 'Credentials',
      subdomains: 'Subdomains',
      legal: 'Governance',
      addProject: 'Add Project',
    },
    hero: {
      utilityPrefix: 'Holding Entity',
      utilityDomain: 'lykkeglobal.com · Primary Domain',
      headline: 'A multisector group for global training, certification, and independent ventures',
      subheadline:
        'Parent web headquarters of Lykke Global Professional Studio Training & Services Group LLC, organized under the laws of New Mexico, USA. A modular architecture uniting international education, B2 QR electronic signatures, quality certification, publishing, and independent project subdomains.',
      primaryCta: 'Enter Educational Platform',
      secondaryCta: 'Explore Subdomains',
      imageCaption: 'Institutional headquarters concept · International operations executed outside the United States',
    },
    metrics: [
      {
        value: '4 Languages',
        label: 'Institutional Reach',
        context: 'Spanish, English, French & Italian',
      },
      {
        value: '8 Pillars',
        label: 'Operating Agreement',
        context: 'Section 1.2 (n) through (u)',
      },
      {
        value: 'B2 · SHA-256',
        label: 'Digital Signature & QR',
        context: 'Custody and instant verification',
      },
      {
        value: 'Subdomains',
        label: 'Modular Architecture',
        context: 'Active, incubating & for sale',
      },
    ],
    education: {
      kicker: 'Educational & Technical Ecosystem',
      title: 'Multidisciplinary platform for technical, business, and digital training',
      lead: 'Three complementary modalities inside our own learning platform designed for operational, technical, commercial, and executive talent.',
      broadDescription:
        'We deliver specialized training across professional development, commercial management, technology, and modern trades. Through practical methodologies, we issue competency certificates validating technical knowledge and workplace execution. Internationally backed credentials with homologated title and apostille options valid worldwide—an actionable path toward economic and human growth.',
      enterCampus: 'Enter campus.lykkeglobalgroup.com',
      languageLinkTitle: 'International Language Academy',
      languageLinkBody:
        'An independent subdomain dedicated to executive and commercial mastery of Spanish, English, French, and Italian for trade, industry, and leadership.',
      languageLinkCta: 'Go to idiomas.lykkeglobal.com',
      tracks: [
        {
          index: '01',
          title: 'Automated Specialized Technical Courses',
          mode: 'Self-Paced · Commercial, Professional & Industrial',
          description:
            'Asynchronous hands-on training in commercial management, industrial operations, modern business systems, productivity, and digital tools.',
          items: [
            'Continuous access from international jurisdictions outside the U.S.',
            'Practical commercial and industrial competency assessments',
            'Verifiable certificate with institutional backing',
          ],
        },
        {
          index: '02',
          title: 'Personalized Online Courses',
          mode: '1-on-1 Coaching · Live Sessions',
          description:
            'Tailored learning itineraries crafted for professionals or corporate teams, with direct mentoring, real-case resolution, and executive tracking.',
          items: [
            'Curriculum adapted to role and productive sector',
            'Dedicated guidance on flexible international schedules',
            'Applied feedback tied to active workplace deliverables',
          ],
        },
        {
          index: '03',
          title: 'Standard Curriculum Careers & Courses',
          mode: 'Regular Plan · Structured Cycles',
          description:
            'Continuous programs organized in progressive modules building comprehensive capability in commerce, administration, technical trades, and innovation.',
          items: [
            'Structured academic calendar and level progression',
            'Guided practical projects in trade and production environments',
            'Optional international backing, homologation, and apostille',
          ],
        },
      ],
    },
    equivalency: {
      kicker: 'Prior Learning & Experience Recognition',
      headline: 'Did not finish graduating? Reach your goal now and earn a credential',
      subline: 'Equivalency study and technical evaluation of your work experience and prior studies.',
      body:
        'Your hands-on experience, acquired knowledge, and unfinished studies hold real value. We conduct a structured equivalency review and competency analysis so you can qualify for a technical training, productivity, and specialty credential across productive, industrial, commercial, and executive branches.',
      levelsTitle: 'Eligible competency levels & branches',
      levels: [
        {
          name: 'Operational & Trade Level',
          detail: 'Technical trades, culinary arts, baking, landscaping, maintenance, and production.',
        },
        {
          name: 'Middle Management & Supervision',
          detail: 'Commercial management, quality control, logistics, plant operations, and productivity.',
        },
        {
          name: 'Executive & Leadership Level',
          detail: 'Industrial business leadership, foreign trade, strategy, and corporate innovation.',
        },
        {
          name: 'Cross-Functional Skills',
          detail: 'Professional development, executive communication, digital transformation, and team leadership.',
        },
      ],
      globalGuarantees: [
        'Internationally backed competency credential',
        'Optional homologated title pathway where applicable',
        'Optional apostille processing for global recognition',
        'Private commercial evaluation under Sec. 1.2 (q) & (r)',
      ],
      cta: 'Request Equivalency Review',
      modalTitle: 'Equivalency & Experience Review Request',
      modalSubtitle: 'Share your background and unfinished studies to receive a preliminary technical assessment.',
    },
    divisions: {
      kicker: 'Operational Divisions',
      title: 'Institutional infrastructure for trust, accreditation, and media',
      subtitle:
        'Beyond education, Lykke Global operates dedicated divisions deployed across their own independent subdomains.',
      signature: {
        domain: 'firma.lykkeglobal.com',
        title: 'Electronic Signature & Digital Custody',
        summary:
          'Automated or specialist-assisted online acquisition, cryptographic backing, and custody for your B2 QR Electronic Signature and Advanced Electronic Signature.',
        definitions: [
          {
            term: 'B2 Electronic Signature with QR Code',
            text: 'Streamlined digital signing credential paired with a unique online-verifiable QR code for certificates, commercial authorizations, and rapid identity verification.',
          },
          {
            term: 'Advanced Electronic Signature',
            text: 'Cryptographic signing mechanism utilizing SHA-256 digests to ensure document integrity, exclusive holder linkage, timestamping, and non-repudiation.',
          },
          {
            term: 'Electronic Custody & Backing',
            text: 'Structured archival of issuance proofs, validity windows, and verification codes supporting private contracts, trade records, and institutional credentials.',
          },
        ],
        cta: 'Open B2 Signature Lab',
      },
      certification: {
        domain: 'certification.lykkeglobal.com',
        title: 'Lykke Global Certification Board',
        summary:
          'An international quality certification body supporting companies and industries seeking recognized accreditation under our institutional seal.',
        definitionTitle: 'What is a Quality Certification Body?',
        definitionBody:
          'An independent entity that audits, assesses, and verifies that an organization’s processes, products, services, and operational controls satisfy rigorous consistency and technical standards. Our seal reinforces trust among clients, partners, and export markets.',
        verifyTitle: 'Verify Corporate Certificate',
        verifyPlaceholder: 'e.g. LGCB-2026-0148',
        verifyButton: 'Verify',
        verifyNotFound: 'No certificate matched that code. Try LGCB-2026-0148.',
        cta: 'Open Certification Portal',
      },
      editorial: {
        domain: 'editorial.lykkeglobal.com',
        title: 'Editorial, Press & Advertising Division',
        summary:
          'Full-service advertising and marketing agency, international publishing house, print and digital media, and audiovisual news production.',
        services: [
          'Full-service advertising, branding, public relations, and digital/traditional marketing agency.',
          'International publishing house for editing, printing, digital formatting, and distribution of books and academic works.',
          'Ownership and management of magazines, print and digital newspapers, journals, and informational portals.',
          'Production, broadcasting, and distribution of news coverage, multimedia reports, and audiovisual programs.',
        ],
        cta: 'Explore Editorial Division',
      },
    },
    ecosystem: {
      kicker: 'Subdomain & Project Ecosystem',
      title: 'One parent domain, multiple independent sites',
      subtitle:
        'Each project can operate on its own dedicated subdomain under the Lykke Global corporate umbrella, or be reserved as a commercial digital asset for sale or lease.',
      tabs: {
        all: 'All',
        active: 'Active',
        development: 'In Development',
        forSale: 'For Sale',
      },
      addButton: 'Add New Project',
      holdingBadge: 'Property of Lykke Global Group LLC · New Mexico, USA',
      independentNote: 'Independent subdomain available for acquisition or commercial license',
      openSite: 'Launch Sub-Site',
      inquire: 'Inquire to Acquire',
      priceLabel: 'Exclusive License',
      leaseLabel: 'Monthly Lease',
      emptyState: 'No projects in this filter yet. Create one using Add New Project.',
      removeCustom: 'Remove',
      toggleAttribution: 'Show LLC attribution',
    },
    agreement: {
      kicker: 'Operating Agreement & Governance',
      title: 'Additional operational pillars and legal framework',
      subtitle:
        'Structured overview of authorized functions under Section 1.2 (n)–(u) and core provisions in Sections 1.3–1.9 of Lykke Global Professional Studio Training & Services Group LLC.',
      pillarsHeading: 'Authorized Operational Units (Section 1.2)',
      governanceHeading: 'Legal & Tax Provisions (Sections 1.3 – 1.9)',
      pillars: [
        {
          clause: '1.2 (n)',
          title: 'Foreign Product Labeling, Private Branding & Packaging',
          summary:
            'Designing, creating, printing, and affixing commercial labels, trademarks, nutritional or technical specifications, compliance tags, and private-label packaging.',
          scope: 'Agricultural products, foods, textiles, hardware, and general merchandise · Executed exclusively outside the U.S.',
        },
        {
          clause: '1.2 (o)',
          title: 'Foreign-to-Foreign Trade with U.S. Customs In-Bond Transit',
          summary:
            'Acquiring vehicles, machinery, and commercial goods in Canada, Europe, and foreign jurisdictions for direct resale and delivery to Guatemala and abroad.',
          scope: 'U.S. Customs In-Bond transit without domestic entry · 100% foreign-source income characterization (IRC § 862).',
        },
        {
          clause: '1.2 (p)',
          title: 'International Tourism, Concierge & Foreign Brokerage',
          summary:
            'Tourism coordination, hospitality advisory, travel concierge, and real estate or commercial brokerage for assets located outside the United States.',
          scope: 'Physical assets located in Guatemala and abroad · Marketed to international clients globally.',
        },
        {
          clause: '1.2 (q)',
          title: 'Global Remote Vocational & Commercial Certifications',
          summary:
            'Designing, administering, and issuing digital training programs, practical evaluations, and private trade credentials (culinary, baking, landscaping, technical, commercial).',
          scope: 'Operated remotely from outside the U.S. strictly as private trade credentials outside academic degree licensing.',
        },
        {
          clause: '1.2 (r)',
          title: 'On-Site & Remote International Certifications Abroad',
          summary:
            'Organizing physical on-site workshops, hands-on training, practical evaluations, and digital certification programs in foreign countries.',
          scope: 'Guatemala, Africa, and international markets under local operational standards outside U.S. jurisdiction.',
        },
        {
          clause: '1.2 (s)',
          title: 'Keynotes, Academic Symposia & Ceremonial Presentations',
          summary:
            'Speaking at industry conferences and hosting occasional ceremonial presentations of privately issued trade credentials in the U.S., Canada, and abroad.',
          scope: 'Temporary business-visitor ceremonial events only, without creating a local branch or permanent campus.',
        },
        {
          clause: '1.2 (t)',
          title: 'Secondary & Basic Academic Platform Services Abroad',
          summary:
            'Designing, hosting, and managing educational platforms and non-university secondary school support (middle and high school) for institutions outside the U.S.',
          scope: 'Strictly under local foreign educational frameworks without issuing unaccredited U.S. academic diplomas.',
        },
        {
          clause: '1.2 (u)',
          title: 'Advertising Agency, Publishing House & News Production',
          summary:
            'Advertising, branding, PR, book and academic publishing, magazines, print/digital newspapers, informational portals, and multimedia news coverage.',
          scope: 'All copyrights, mastheads, and catalogs governed by non-U.S. domicile rules in Sections 6.2 and 7.1.',
        },
      ],
      governance: [
        {
          section: '1.3',
          title: 'Powers of the Company',
          body: 'Full rights and privileges under the New Mexico Limited Liability Company Act to contract, hold assets, establish international operational branches abroad, and execute all Section 1.2 purposes.',
        },
        {
          section: '1.4 – 1.5',
          title: 'Principal Place of Business & Registered Agent',
          body: 'The principal office may be located within or outside New Mexico or the United States as determined by management. Registered office and agent in New Mexico remain as specified in the Articles of Organization.',
        },
        {
          section: '1.6',
          title: 'Perpetual Term',
          body: 'The Company term is perpetual unless dissolved and terminated pursuant to the Operating Agreement or applicable New Mexico law.',
        },
        {
          section: '1.7',
          title: 'Tax Classification (Disregarded Entity)',
          body: 'While 100% owned by the Founding Member, treated as a Foreign-Owned U.S. Disregarded Entity under Treasury Regulation § 301.7701-3. Transitions to partnership (Subchapter K) only upon Class A equity vesting in a second tax-recognized member.',
        },
        {
          section: '1.8',
          title: 'Confidentiality & Contractual Adhesion',
          body: 'All proprietary methods, ideas, software, client lists, and IP remain indefinitely confidential. External collaborators and participants expressly or tacitly adhere by conduct to non-disclosure and non-replication covenants under Pacta Sunt Servanda.',
        },
        {
          section: '1.9',
          title: 'Automatic Springing Multi-Member Transition',
          body: 'Establishes automatic multi-member governance transition mechanisms triggered by majority-age unit conversions or qualifying equity transfers.',
        },
      ],
    },
    footer: {
      statement: 'Lykke Global Professional Studio Training & Services Group LLC',
      registry: 'Organized under the New Mexico Limited Liability Company Act · United States of America',
      columns: {
        divisions: 'Divisions',
        ecosystem: 'Ecosystem',
        governance: 'Governance',
      },
      copyright: '© 2026 Lykke Global Professional Studio Training & Services Group LLC. All rights reserved.',
    },
    modals: {
      close: 'Close',
      submit: 'Submit Request',
      cancel: 'Cancel',
      successTitle: 'Submission saved',
    },
  },
  fr: {
    groupTerm: 'Groupe Multisectoriel',
    legalEntity: 'Lykke Global Professional Studio Training & Services Group LLC',
    custodianLine: 'Custodian under the State of New Mexico, USA · Foreign-Owned U.S. Disregarded Entity',
    nav: {
      divisions: 'Divisions',
      academy: 'Académie',
      credentials: 'Accréditations',
      subdomains: 'Sous-domaines',
      legal: 'Gouvernance',
      addProject: 'Ajouter un Projet',
    },
    hero: {
      utilityPrefix: 'Entité mère',
      utilityDomain: 'lykkeglobal.com · Domaine Principal',
      headline: 'Un groupe multisectoriel dédié à la formation, la certification et aux projets globaux',
      subheadline:
        'Siège numérique de Lykke Global Professional Studio Training & Services Group LLC, constituée au Nouveau-Mexique (États-Unis). Une architecture modulaire reliant formation internationale, signature électronique B2 QR, certification qualité, édition et sous-domaines indépendants.',
      primaryCta: 'Accéder à la Plateforme Éducative',
      secondaryCta: 'Explorer les Sous-domaines',
      imageCaption: 'Siège conceptuel du groupe · Opérations internationales exécutées hors des États-Unis',
    },
    metrics: [
      { value: '4 Langues', label: 'Portée Institutionnelle', context: 'Espagnol, anglais, français et italien' },
      { value: '8 Piliers', label: 'Contrat d’Opérations', context: 'Section 1.2 (n) à (u)' },
      { value: 'B2 · SHA-256', label: 'Signature & QR', context: 'Garde et vérification immédiate' },
      { value: 'Sous-domaines', label: 'Architecture Modulaire', context: 'Actifs propres et disponibles à la vente' },
    ],
    education: {
      kicker: 'Écosystème Éducatif & Technique',
      title: 'Plateforme multidisciplinaire d’entraînement technique, commercial et numérique',
      lead: 'Trois modalités complémentaires pour former des profils opérationnels, techniques, commerciaux et exécutifs.',
      broadDescription:
        'Nous assurons une formation spécialisée en développement professionnel, gestion commerciale, technologie et métiers modernes. Grâce à des méthodologies pratiques, nous délivrons des certificats de compétences attestant la capacité d’exécution réelle, avec option de titre homologué et d’apostille reconnue à l’échelle mondiale.',
      enterCampus: 'Accéder à campus.lykkeglobalgroup.com',
      languageLinkTitle: 'Académie Internationale de Langues',
      languageLinkBody:
        'Sous-domaine dédié à la maîtrise exécutive et technique de l’espagnol, de l’anglais, du français et de l’italien pour le commerce et l’industrie.',
      languageLinkCta: 'Ouvrir idiomas.lykkeglobal.com',
      tracks: [
        {
          index: '01',
          title: 'Cours Techniques Spécialisés Automatisés',
          mode: 'Autonome · Commercial, Professionnel & Industriel',
          description: 'Programmes asynchrones pratiques en gestion commerciale, opérations industrielles, productivité et outils numériques.',
          items: [
            'Accès continu hors juridiction américaine',
            'Évaluations pratiques de compétences professionnelles',
            'Certificat vérifiable avec appui institutionnel',
          ],
        },
        {
          index: '02',
          title: 'Cours en Ligne Personnalisés',
          mode: 'Mentorat 1-à-1 · En Direct',
          description: 'Parcours conçus sur mesure pour professionnels et entreprises, avec accompagnement direct et cas réels.',
          items: [
            'Programme adapté au poste et au secteur',
            'Suivi personnalisé selon vos horaires',
            'Retour appliqué aux projets opérationnels',
          ],
        },
        {
          index: '03',
          title: 'Cursus et Cours du Plan Régulier',
          mode: 'Programme Structuré · Par Cycles',
          description: 'Formations progressives couvrant commerce, gestion, métiers techniques et innovation d’entreprise.',
          items: [
            'Calendrier régulier et progression par niveaux',
            'Projets pratiques en contexte professionnel',
            'Option d’appui international, homologation et apostille',
          ],
        },
      ],
    },
    equivalency: {
      kicker: 'Validation des Acquis et Études',
      headline: 'Vous n’avez pas terminé votre diplôme ? Obtenez votre accréditation',
      subline: 'Étude d’équivalences et analyse technique de votre parcours professionnel.',
      body:
        'Votre expérience pratique et vos études inachevées représentent un capital réel. Nous menons une analyse d’équivalences pour vous permettre d’obtenir une certification technique de productivité et de spécialité aux niveaux opérationnel, intermédiaire et exécutif.',
      levelsTitle: 'Niveaux et spécialités évaluables',
      levels: [
        { name: 'Niveau Opérationnel & Métiers', detail: 'Cuisine, boulangerie, aménagement, maintenance et production.' },
        { name: 'Niveau Intermédiaire', detail: 'Gestion commerciale, contrôle qualité, logistique et opérations.' },
        { name: 'Niveau Exécutif & Leadership', detail: 'Direction industrielle, commerce extérieur et stratégie.' },
        { name: 'Compétences Transversales', detail: 'Développement professionnel, communication et innovation.' },
      ],
      globalGuarantees: [
        'Certificat de compétences à portée internationale',
        'Option de titre homologué selon les cadres applicables',
        'Option d’apostille internationale',
        'Évaluation privée conforme à la Sec. 1.2 (q) et (r)',
      ],
      cta: 'Demander une Étude d’Équivalence',
      modalTitle: 'Demande d’Étude d’Équivalence',
      modalSubtitle: 'Décrivez votre expérience et vos études antérieures pour une analyse préliminaire.',
    },
    divisions: {
      kicker: 'Divisions Opérationnelles',
      title: 'Infrastructure institutionnelle de confiance, qualité et médias',
      subtitle: 'Des divisions spécialisées déployées chacune sur leur propre sous-domaine indépendant.',
      signature: {
        domain: 'firma.lykkeglobal.com',
        title: 'Signature Électronique & Garde Numérique',
        summary:
          'Acquisition en ligne automatisée ou assistée, sauvegarde cryptographique et vérification de la Signature Électronique B2 avec code QR et Signature Avancée.',
        definitions: [
          {
            term: 'Signature Électronique B2 avec Code QR',
            text: 'Identifiant de signature agile associé à un code QR vérifiable en ligne pour attestations et autorisations commerciales.',
          },
          {
            term: 'Signature Électronique Avancée',
            text: 'Empreinte cryptographique SHA-256 assurant intégrité, lien exclusif au titulaire, horodatage et non-répudiation.',
          },
          {
            term: 'Garde & Sauvegarde Électronique',
            text: 'Conservation structurée des preuves d’émission et codes de contrôle pour appuyer vos opérations et contrats.',
          },
        ],
        cta: 'Ouvrir le Laboratoire B2',
      },
      certification: {
        domain: 'certification.lykkeglobal.com',
        title: 'Lykke Global Certification Board',
        summary: 'Organisme certificateur de qualité et sceau d’accréditation internationale pour entreprises et industries.',
        definitionTitle: 'Qu’est-ce qu’un Organisme de Certification Qualité ?',
        definitionBody:
          'Un tiers indépendant qui évalue et atteste que les processus, produits et opérations d’une organisation respectent des normes rigoureuses de constance et d’excellence technique.',
        verifyTitle: 'Vérifier un Certificat',
        verifyPlaceholder: 'Ex. LGCB-2026-0148',
        verifyButton: 'Vérifier',
        verifyNotFound: 'Aucun certificat trouvé. Essayez LGCB-2026-0148.',
        cta: 'Voir le Portail Certification',
      },
      editorial: {
        domain: 'editorial.lykkeglobal.com',
        title: 'Division Éditoriale, Presse & Publicité',
        summary: 'Agence de publicité et marketing, maison d’édition internationale, presse écrite/numérique et production audiovisuelle.',
        services: [
          'Agence complète de publicité, branding, relations publiques et marketing.',
          'Maison d’édition pour livres, travaux académiques et revues spécialisées.',
          'Journaux imprimés et numériques, revues et portails d’information.',
          'Production journalistique, reportages multimédias et programmes audiovisuels.',
        ],
        cta: 'Explorer l’Édition',
      },
    },
    ecosystem: {
      kicker: 'Écosystème de Sous-domaines & Projets',
      title: 'Un domaine principal, plusieurs sites indépendants',
      subtitle: 'Chaque projet dispose de son sous-domaine dédié sous Lykke Global ou peut être réservé pour vente ou licence.',
      tabs: { all: 'Tous', active: 'Actifs', development: 'En Développement', forSale: 'À Vendre' },
      addButton: 'Ajouter un Projet',
      holdingBadge: 'Propriété de Lykke Global Group LLC · New Mexico, USA',
      independentNote: 'Sous-domaine indépendant disponible à la licence ou à l’acquisition',
      openSite: 'Ouvrir le Sous-site',
      inquire: 'Demander une Offre',
      priceLabel: 'Licence Exclusive',
      leaseLabel: 'Bail Mensuel',
      emptyState: 'Aucun projet dans cette catégorie.',
      removeCustom: 'Supprimer',
      toggleAttribution: 'Afficher l’appartenance LLC',
    },
    agreement: {
      kicker: 'Contrat d’Opérations & Gouvernance',
      title: 'Piliers opérationnels additionnels et cadre juridique',
      subtitle: 'Synthèse des activités autorisées (Section 1.2 n–u) et règles de gouvernance (Sections 1.3–1.9).',
      pillarsHeading: 'Unités Opérationnelles Autorisées (Section 1.2)',
      governanceHeading: 'Dispositions Légales et Fiscales (Sections 1.3 – 1.9)',
      pillars: [
        { clause: '1.2 (n)', title: 'Étiquetage, Marque Propre & Emballage', summary: 'Conception, impression et pose d’étiquettes commerciales, nutritionnelles et emballages de marque propre.', scope: 'Aliments, agriculture, textiles, quincaillerie · Exécuté hors des États-Unis.' },
        { clause: '1.2 (o)', title: 'Négoce International In-Bond', summary: 'Achat de véhicules, machines et marchandises au Canada/Europe pour revente directe au Guatemala et à l’étranger.', scope: 'Transit U.S. Customs In-Bond · Revenus de source étrangère (IRC § 862).' },
        { clause: '1.2 (p)', title: 'Tourisme, Conciergerie & Courtage Étranger', summary: 'Coordination touristique, hôtellerie et courtage immobilier ou commercial sur des actifs hors des États-Unis.', scope: 'Actifs physiques au Guatemala et à l’international.' },
        { clause: '1.2 (q)', title: 'Certifications Professionnelles à Distance', summary: 'Programmes numériques et évaluations pratiques pour métiers culinaires, techniques et commerciaux.', scope: 'Accréditations privées hors licence académique américaine.' },
        { clause: '1.2 (r)', title: 'Certifications Présentielles à l’Étranger', summary: 'Ateliers pratiques et certifications commerciales organisés entièrement hors des États-Unis.', scope: 'Guatemala, Afrique et marchés internationaux.' },
        { clause: '1.2 (s)', title: 'Conférences, Symposia & Cérémonies', summary: 'Interventions professionnelles et cérémonies occasionnelles de remise d’accréditations.', scope: 'Visites temporaires sans implantation permanente.' },
        { clause: '1.2 (t)', title: 'Plateformes Scolaires Secondaires à l’Étranger', summary: 'Hébergement et soutien de plateformes secondaires (collège, lycée) hors des États-Unis.', scope: 'Conformité aux cadres éducatifs locaux étrangers.' },
        { clause: '1.2 (u)', title: 'Publicité, Édition & Production Média', summary: 'Agence marketing, maison d’édition, presse écrite/numérique et production d’actualités.', scope: 'Droits de propriété intellectuelle régis par les Sections 6.2 et 7.1.' },
      ],
      governance: [
        { section: '1.3', title: 'Pouvoirs de la Société', body: 'Pleine capacité juridique selon la New Mexico LLC Act pour contracter et établir des antennes internationales.' },
        { section: '1.4 – 1.5', title: 'Siège Principal & Agent Enregistré', body: 'Le bureau principal peut se situer au Nouveau-Mexique ou à l’étranger ; l’agent enregistré reste au Nouveau-Mexique.' },
        { section: '1.6', title: 'Durée Perpétuelle', body: 'La société est constituée pour une durée perpétuelle sauf dissolution conformément à la loi.' },
        { section: '1.7', title: 'Classification Fiscale', body: 'Foreign-Owned U.S. Disregarded Entity (Treas. Reg. § 301.7701-3) tant qu’elle est détenue à 100 % par le fondateur.' },
        { section: '1.8', title: 'Confidentialité & Adhésion', body: 'Obligation indéfinie de non-divulgation et adhésion expresse ou tacite des collaborateurs (Pacta Sunt Servanda).' },
        { section: '1.9', title: 'Transition Multi-Membres', body: 'Mécanisme de transition automatique en société multi-membres selon la conversion des parts.' },
      ],
    },
    footer: {
      statement: 'Lykke Global Professional Studio Training & Services Group LLC',
      registry: 'Organisée sous la New Mexico Limited Liability Company Act · États-Unis',
      columns: { divisions: 'Divisions', ecosystem: 'Écosystème', governance: 'Gouvernance' },
      copyright: '© 2026 Lykke Global Professional Studio Training & Services Group LLC. Tous droits réservés.',
    },
    modals: { close: 'Fermer', submit: 'Envoyer', cancel: 'Annuler', successTitle: 'Enregistrement effectué' },
  },
  it: {
    groupTerm: 'Gruppo Multisettoriale',
    legalEntity: 'Lykke Global Professional Studio Training & Services Group LLC',
    custodianLine: 'Custodian under the State of New Mexico, USA · Foreign-Owned U.S. Disregarded Entity',
    nav: {
      divisions: 'Divisioni',
      academy: 'Accademia',
      credentials: 'Credenziali',
      subdomains: 'Sottodomini',
      legal: 'Governance',
      addProject: 'Aggiungi Progetto',
    },
    hero: {
      utilityPrefix: 'Entità titolare',
      utilityDomain: 'lykkeglobal.com · Dominio Principale',
      headline: 'Un gruppo multisettoriale per formazione, certificazione e progetti globali',
      subheadline:
        'Sede digitale principale di Lykke Global Professional Studio Training & Services Group LLC, costituita in New Mexico, USA. Una piattaforma modulare che riunisce formazione internazionale, firma elettronica B2 QR, certificazione qualità, editoria e sottodomini indipendenti.',
      primaryCta: 'Accedi alla Piattaforma Educativa',
      secondaryCta: 'Esplora i Sottodomini',
      imageCaption: 'Sede concettuale del gruppo · Operazioni internazionali svolte fuori dagli Stati Uniti',
    },
    metrics: [
      { value: '4 Lingue', label: 'Portata Istituzionale', context: 'Spagnolo, inglese, francese e italiano' },
      { value: '8 Pilastri', label: 'Accordo Operativo', context: 'Sezione 1.2 da (n) a (u)' },
      { value: 'B2 · SHA-256', label: 'Firma & QR', context: 'Custodia e verifica immediata' },
      { value: 'Sottodomini', label: 'Architettura Modulare', context: 'Attivi, in sviluppo e in vendita' },
    ],
    education: {
      kicker: 'Ecosistema Educativo e Tecnico',
      title: 'Piattaforma multidisciplinare di formazione tecnica, aziendale e digitale',
      lead: 'Tre modalità complementari nella nostra piattaforma per ruoli operativi, tecnici, commerciali ed esecutivi.',
      broadDescription:
        'Offriamo formazione specializzata nello sviluppo professionale, gestione commerciale, tecnologia e mestieri moderni. Attraverso metodologie pratiche rilasciamo certificati di competenza con supporto internazionale, opzione di titolo omologato e apostilla valida a livello mondiale.',
      enterCampus: 'Accedi a campus.lykkeglobalgroup.com',
      languageLinkTitle: 'Accademia Internazionale di Lingue',
      languageLinkBody:
        'Un sottodominio indipendente dedicato allo spagnolo, inglese, francese e italiano per commercio, industria e leadership.',
      languageLinkCta: 'Vai a idiomas.lykkeglobal.com',
      tracks: [
        {
          index: '01',
          title: 'Corsi Tecnici Specializzati Automatizzati',
          mode: 'Autonomo · Commerciale, Professionale e Industriale',
          description: 'Programmi asincroni pratici in gestione commerciale, operazioni industriali, produttività e strumenti digitali.',
          items: [
            'Accesso continuo fuori dalla giurisdizione USA',
            'Valutazioni pratiche di competenza professionale',
            'Certificato verificabile con supporto istituzionale',
          ],
        },
        {
          index: '02',
          title: 'Corsi Online Personalizzati',
          mode: 'Tutoraggio 1-a-1 · Live',
          description: 'Percorsi su misura per professionisti e aziende con mentor diretto, casi reali e monitoraggio esecutivo.',
          items: [
            'Programma adattato al ruolo e al settore',
            'Supporto personalizzato in orari flessibili',
            'Feedback applicato a progetti lavorativi reali',
          ],
        },
        {
          index: '03',
          title: 'Percorsi e Corsi del Piano Regolare',
          mode: 'Struttura Regolare · Per Cicli',
          description: 'Programmi progressivi in commercio, amministrazione, mestieri tecnici e innovazione aziendale.',
          items: [
            'Calendario regolare e progressione per livelli',
            'Esercitazioni pratiche in ambito produttivo',
            'Opzione di supporto internazionale, omologazione e apostilla',
          ],
        },
      ],
    },
    equivalency: {
      kicker: 'Riconoscimento di Esperienza e Studi',
      headline: 'Non sei riuscito a laurearti? Ottieni ora una credenziale tecnica',
      subline: 'Studio delle equivalenze e valutazione della tua esperienza professionale.',
      body:
        'La tua esperienza pratica e gli studi non completati hanno valore reale. Effettuiamo un’analisi di equivalenza per accedere a una credenziale tecnica di produttività e specialità a livello operativo, intermedio ed esecutivo.',
      levelsTitle: 'Livelli e settori valutabili',
      levels: [
        { name: 'Livello Operativo e Mestieri', detail: 'Cucina, panetteria, paesaggistica, manutenzione e produzione.' },
        { name: 'Livello Intermedio', detail: 'Gestione commerciale, controllo qualità, logistica e operazioni.' },
        { name: 'Livello Esecutivo e Leadership', detail: 'Direzione industriale, commercio estero e strategia.' },
        { name: 'Competenze Trasversali', detail: 'Sviluppo professionale, comunicazione e innovazione.' },
      ],
      globalGuarantees: [
        'Certificato di competenza con supporto internazionale',
        'Opzione di titolo omologato secondo gli accordi applicabili',
        'Opzione con apostilla internazionale',
        'Valutazione privata ai sensi della Sec. 1.2 (q) e (r)',
      ],
      cta: 'Richiedi Studio di Equivalenza',
      modalTitle: 'Richiesta di Valutazione ed Equivalenza',
      modalSubtitle: 'Descrivi la tua esperienza e gli studi svolti per ricevere un’analisi preliminare.',
    },
    divisions: {
      kicker: 'Divisioni Operative',
      title: 'Infrastruttura istituzionale di fiducia, accreditamento e media',
      subtitle: 'Divisioni specializzate attive su sottodomini indipendenti.',
      signature: {
        domain: 'firma.lykkeglobal.com',
        title: 'Firma Elettronica e Custodia Digitale',
        summary:
          'Acquisizione online automatizzata o assistita, supporto crittografico e custodia di Firma Elettronica B2 con QR e Firma Elettronica Avanzata.',
        definitions: [
          {
            term: 'Firma Elettronica B2 con Codice QR',
            text: 'Credenziale di firma digitale agile collegata a un QR verificabile online per certificati e autorizzazioni commerciali.',
          },
          {
            term: 'Firma Elettronica Avanzata',
            text: 'Impronta crittografica SHA-256 che garantisce integrità, collegamento univoco al titolare, marcatura temporale e non ripudio.',
          },
          {
            term: 'Custodia e Backup Elettronico',
            text: 'Conservazione strutturata delle prove di emissione e codici di verifica a supporto di contratti e accreditamenti.',
          },
        ],
        cta: 'Apri Laboratorio B2',
      },
      certification: {
        domain: 'certification.lykkeglobal.com',
        title: 'Lykke Global Certification Board',
        summary: 'Organismo di certificazione qualità e sigillo di accreditamento internazionale per imprese e industrie.',
        definitionTitle: 'Che cos’è un Ente Certificatore di Qualità?',
        definitionBody:
          'Un organismo indipendente che verifica come i processi, i prodotti e le operazioni aziendali rispettino rigorosi standard di qualità e coerenza tecnica.',
        verifyTitle: 'Verifica Certificato Aziendale',
        verifyPlaceholder: 'Es. LGCB-2026-0148',
        verifyButton: 'Verifica',
        verifyNotFound: 'Nessun certificato trovato. Prova LGCB-2026-0148.',
        cta: 'Apri Portale Certificazione',
      },
      editorial: {
        domain: 'editorial.lykkeglobal.com',
        title: 'Divisione Editoriale, Stampa e Pubblicità',
        summary: 'Agenzia di pubblicità e marketing, casa editrice internazionale, stampa digitale e produzione giornalistica.',
        services: [
          'Agenzia completa di pubblicità, branding, PR e marketing.',
          'Casa editrice per libri, opere accademiche e riviste.',
          'Giornali cartacei e digitali, riviste e portali informativi.',
          'Produzione giornalistica, reportage multimediali e contenuti audiovisivi.',
        ],
        cta: 'Esplora Divisione Editoriale',
      },
    },
    ecosystem: {
      kicker: 'Ecosistema di Sottodomini e Progetti',
      title: 'Un dominio madre, molteplici siti indipendenti',
      subtitle: 'Ogni progetto può operare sul proprio sottodominio dedicato sotto Lykke Global oppure essere riservato alla vendita o licenza.',
      tabs: { all: 'Tutti', active: 'Attivi', development: 'In Sviluppo', forSale: 'In Vendita' },
      addButton: 'Aggiungi Progetto',
      holdingBadge: 'Proprietà di Lykke Global Group LLC · New Mexico, USA',
      independentNote: 'Sottodominio indipendente disponibile per licenza o acquisizione',
      openSite: 'Apri Sottosito',
      inquire: 'Richiedi Offerta',
      priceLabel: 'Licenza Esclusiva',
      leaseLabel: 'Canone Mensile',
      emptyState: 'Nessun progetto in questa categoria.',
      removeCustom: 'Rimuovi',
      toggleAttribution: 'Mostra appartenenza LLC',
    },
    agreement: {
      kicker: 'Accordo Operativo e Governance',
      title: 'Pilastri operativi aggiuntivi e quadro legale',
      subtitle: 'Riepilogo delle attività autorizzate (Sezione 1.2 n–u) e principi delle Sezioni 1.3–1.9.',
      pillarsHeading: 'Unità Operative Autorizzate (Sezione 1.2)',
      governanceHeading: 'Disposizioni Legali e Fiscali (Sezioni 1.3 – 1.9)',
      pillars: [
        { clause: '1.2 (n)', title: 'Etichettatura, Private Label e Packaging', summary: 'Design, stampa e applicazione di etichette commerciali, nutrizionali e packaging private label.', scope: 'Alimenti, agricoltura, tessili, ferramenta · Eseguito fuori dagli USA.' },
        { clause: '1.2 (o)', title: 'Commercio Estero In-Bond', summary: 'Acquisto di veicoli, macchinari e merci in Canada/Europa per rivendita diretta in Guatemala e all’estero.', scope: 'Transito U.S. Customs In-Bond · Reddito estero (IRC § 862).' },
        { clause: '1.2 (p)', title: 'Turismo, Concierge e Intermediazione Estera', summary: 'Coordinamento turistico, ospitalità e intermediazione immobiliare o commerciale fuori dagli USA.', scope: 'Asset fisici in Guatemala e mercati internazionali.' },
        { clause: '1.2 (q)', title: 'Certificazioni Professionali Remote Globali', summary: 'Programmi digitali e valutazioni pratiche per mestieri culinari, tecnici e commerciali.', scope: 'Credenziali private fuori da licenze accademiche USA.' },
        { clause: '1.2 (r)', title: 'Certificazioni in Presenza all’Estero', summary: 'Workshop pratici e certificazioni commerciali svolte interamente fuori dagli Stati Uniti.', scope: 'Guatemala, Africa e mercati internazionali.' },
        { clause: '1.2 (s)', title: 'Conferenze, Simposi e Cerimonie', summary: 'Interventi professionali e presentazioni cerimoniali occasionali di credenziali.', scope: 'Visite temporanee senza filiale permanente.' },
        { clause: '1.2 (t)', title: 'Piattaforme Scolastiche Secondarie all’Estero', summary: 'Hosting e gestione di piattaforme educative secondarie fuori dagli USA.', scope: 'Conformità ai quadri scolastici locali esteri.' },
        { clause: '1.2 (u)', title: 'Pubblicità, Editoria e Produzione News', summary: 'Agenzia marketing, casa editrice, stampa digitale e produzione giornalistica.', scope: 'Diritti d’autore regolati dalle Sezioni 6.2 e 7.1.' },
      ],
      governance: [
        { section: '1.3', title: 'Poteri della Società', body: 'Piena capacità giuridica secondo la New Mexico LLC Act per contrattare e operare all’estero.' },
        { section: '1.4 – 1.5', title: 'Sede Principale e Agente Registrato', body: 'La sede operativa può trovarsi in New Mexico o all’estero; l’agente registrato resta in New Mexico.' },
        { section: '1.6', title: 'Durata Perpetua', body: 'Durata perpetua salvo scioglimento previsto dall’accordo o dalla legge.' },
        { section: '1.7', title: 'Classificazione Fiscale', body: 'Foreign-Owned U.S. Disregarded Entity (Treas. Reg. § 301.7701-3) fino a proprietà 100% del fondatore.' },
        { section: '1.8', title: 'Riservatezza e Adesione', body: 'Obbligo indefinito di riservatezza e adesione espressa o tacita dei collaboratori (Pacta Sunt Servanda).' },
        { section: '1.9', title: 'Transizione Multi-Membro', body: 'Transizione automatica a struttura multi-membro al verificarsi delle condizioni di conversione.' },
      ],
    },
    footer: {
      statement: 'Lykke Global Professional Studio Training & Services Group LLC',
      registry: 'Costituita ai sensi della New Mexico Limited Liability Company Act · Stati Uniti',
      columns: { divisions: 'Divisioni', ecosystem: 'Ecosistema', governance: 'Governance' },
      copyright: '© 2026 Lykke Global Professional Studio Training & Services Group LLC. Tutti i diritti riservati.',
    },
    modals: { close: 'Chiudi', submit: 'Invia', cancel: 'Annulla', successTitle: 'Richiesta registrata' },
  },
};
