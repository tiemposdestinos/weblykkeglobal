import type { Lang } from '../types/lykke';

export const VIEWS_COPY = {
  es: {
    veritasQualityKicker: 'Certificadora Internacional de Calidad',
    veritasQualityIntro:
      'Acreditación de estándares de calidad, trazabilidad y excelencia operativa para empresas, instituciones educativas y comercios que desean destacar con nuestro sello oficial.',
    veritasCards: [
      {
        title: 'Comprar Certificación de Calidad',
        desc: 'Adquiere directamente la evaluación formal y derecho de uso del sello oficial Lykke Veritas International Board para tus instalaciones, servicios o productos.',
        cta: 'Comprar',
        action: 'Comprar Certificación de Calidad — Lykke Veritas International Board',
      },
      {
        title: 'Inicia Proceso de Evaluación',
        desc: 'Registra tu empresa para auditoría documental y operativa paso a paso con nuestro comité técnico evaluador.',
        cta: 'Adquiere el servicio',
        action: 'Iniciar Proceso de Evaluación — Lykke Veritas International Board',
      },
      {
        title: 'Proceso Básico Internacional',
        desc: '1) Solicitud y diagnóstico inicial → 2) Verificación documental y procesos → 3) Emisión del sello verificable con código QR por 2 años.',
        cta: 'Añade alianza comercial para tu negocio',
        action: 'Guía y Alianza de Calidad — Lykke Veritas International Board',
      },
    ],
    sigKicker: 'División de Seguridad y Respaldo Digital',
    sigTitle: 'Adquiere tu Firma Electrónica',
    sigIntro:
      'Emisión, respaldo criptográfico, código QR verificable y custodia internacional al precio más competitivo del mercado.',
    sigTabs: {
      tech: 'Explicación técnica, respaldo y validez',
      b2: 'Adquirir Firma Electrónica B2',
      qr: 'Adquirir Firma Electrónica con QR',
      adv: 'Adquirir Firma Electrónica Avanzada',
    },
    sigCards: [
      {
        title: 'Explicación Técnica',
        body: 'Cada firma electrónica emitida bajo nuestro sistema genera una huella criptográfica SHA-256 única vinculada al titular, fecha y hora exacta de emisión (sello de tiempo). Cualquier alteración posterior invalida la correspondencia.',
      },
      {
        title: '¿Por qué necesitas nuestro respaldo?',
        body: 'Evita fraudes, suplantación de identidad y cuestionamientos sobre contratos, cartas o diplomas. Guardamos el registro de verificación y código QR en custodia segura para que clientes y aliados validen tu firma en cualquier momento.',
      },
      {
        title: 'Precio más competitivo del mercado internacional',
        body: 'Frente a proveedores tradicionales con costos elevados y trámites lentos, ofrecemos activación ágil en línea con tarifas altamente competitivas para personas, emprendedores, pymes y corporativos en múltiples países.',
      },
      {
        title: 'Validez e interoperabilidad internacional',
        body: 'Alineada a principios internacionales de integridad y no repudio (documentos electrónicos y comercio transfronterizo), nuestra firma B2, QR y Avanzada aporta evidencia técnica verificable para acuerdos comerciales y académicos globales.',
      },
    ],
    sigConsultBtn: 'Solicitar Asesoría / Cotización',
    sigConsultTopic: 'Consulta Técnica — Firma Electrónica',
    sigLabBtn: 'Abrir Laboratorio de Emisión y Custodia QR',
    sigAcquirePrefix: 'Adquirir',
    sigTiers: [
      {
        id: 'b2',
        name: 'Firma Electrónica B2',
        price: 'Desde $35 USD',
        desc: 'Identidad digital verificable y huella criptográfica SHA-256 para respaldar contratos, cartas y expedientes.',
      },
      {
        id: 'qr',
        name: 'Firma Electrónica con Código QR',
        price: 'Desde $49 USD',
        desc: 'Sello QR instantáneo escaneable desde cualquier dispositivo para comprobar autenticidad y titularidad al instante.',
      },
      {
        id: 'adv',
        name: 'Firma Electrónica Avanzada',
        price: 'Desde $79 USD',
        desc: 'Respaldo corporativo ampliado con custodia extendida para gerencia, representaciones y convenios internacionales.',
      },
    ],
    academic: {
      'business-school': {
        kicker: 'Formación Ejecutiva',
        title: 'Escuela de Negocios Lykke Global',
        body: 'Programas prácticos en dirección empresarial, finanzas, comercio internacional, ventas consultivas, emprendimiento e innovación para niveles operativos, medios y ejecutivos.',
        cta: 'Ingresar a la Escuela de Negocios',
      },
      'language-academy': {
        kicker: 'idiomas.lykkeglobal.com',
        title: 'Academia de Lenguas Lykke Global',
        body: 'Formación comunicativa en inglés, español, francés, italiano y portugués orientada a negocios, certificaciones A1–C2 y desempeño internacional.',
        cta: 'Solicitar inscripción en Idiomas',
      },
      'intensive-courses': {
        kicker: 'Modalidad Acelerada',
        title: 'Cursos Intensivos y Súper Intensivo',
        body: 'Rutas rápidas de especialización intensiva para profesionales y empresas que necesitan resultados verificables en semanas.',
        cta: 'Inscribirme en Curso Intensivo',
      },
      equivalency: {
        kicker: 'Reconocimiento de Experiencia',
        title: 'Adherirse y Equivalencias',
        body: 'Si cuentas con experiencia laboral, capacitación previa o estudios no finalizados, evaluamos tu trayectoria y equivalencias para optar a una credencial técnica oficial.',
        cta: 'Iniciar Estudio de Equivalencia',
      },
      'finish-education': {
        kicker: 'Continuidad Académica',
        title: 'Termina tu Formación y Profesionalización Empresarial',
        body: 'Completa tus metas académicas y ejecutivas combinando cursos modulares, acompañamiento virtual y acreditación de competencias.',
        cta: 'Recibir Asesoría Personalizada',
      },
      'acquire-credential': {
        kicker: 'Respaldo Documental',
        title: 'Adquiere tu Credencial Oficial',
        body: 'Credenciales digitales e impresas con código único verificable en línea, diseñadas para fortalecer tu hoja de vida y proyección internacional.',
        cta: 'Solicitar mi Credencial',
      },
      'intl-certification': {
        kicker: 'Acreditación Global',
        title: 'Certificación Internacional',
        body: 'Certificados de competencias laborales y especialización con respaldo internacional y consulta pública en nuestro registro de verificación QR.',
        cta: 'Comprar Certificación Internacional',
      },
      'apostille-certification': {
        kicker: 'Trámite Internacional',
        title: 'Certificación con Homologación y Apostilla',
        body: 'Gestión de respaldo internacional con opción a homologación académica y apostilla conforme a convenios internacionales vigentes.',
        cta: 'Consultar Homologación y Apostilla',
      },
    },
    equivFormBtn: 'Formulario Técnico de Equivalencias',
    subdomainsKicker: 'Software e IT · Activos Digitales',
    subdomainsTitle: 'Adquirir su Subdominio',
    subdomainsIntro:
      'Servicio tecnológico ofrecido por nuestra división de Software e IT: subdominios estratégicos reservados bajo lykkeglobal.com para desplegar tu proyecto, portal o marca comercial.',
    clauseLabel: 'Cláusula de Uso Aceptable y Derecho de Revocación:',
    clauseBody:
      'Lykke Global Studio Professional Training & Services Group LLC se reserva el derecho de suspender o retirar cualquier subdominio asignado por mala utilización, spam, fines no legales que puedan causar problemas o mala imagen al dominio principal (lykkeglobal.com) o por falta de pago.',
    subdomainBtn: 'Adquirir su Subdominio',
    otherIntro:
      'Rama divisoria dedicada a iniciativas comerciales internacionales, representación de marcas, líneas especializadas y proyectos empresariales fuera de los catálogos estándar.',
    otherItems: [
      {
        title: 'International Trade & Product Distribution',
        desc: 'Conexión comercial, distribución de mercancías y desarrollo de canales de venta entre América y Europa.',
        cta: 'Adquiere el servicio',
      },
      {
        title: 'Brand Representation & Private Label',
        desc: 'Representación comercial de firmas, productos especializados y desarrollo de marca privada para mercados emergentes.',
        cta: 'Adquiere el servicio',
      },
      {
        title: 'Special Commercial Projects & Sourcing',
        desc: 'Búsqueda de proveedores, negociación B2B y estructuración de operaciones comerciales bajo demanda.',
        cta: 'Comprar',
      },
      {
        title: 'Joint Ventures & New Market Entry',
        desc: 'Co-inversión operativa y apertura estratégica de nuevas unidades de negocio internacionales.',
        cta: 'Añade alianza comercial para tu negocio',
      },
    ],
    groupTitle: 'Portales del Grupo',
    groupSub: 'Divisiones y subdominios operativos de Lykke Global Group.',
    addProject: 'Añadir Proyecto',
    openPortal: 'Abrir portal',
    remove: 'Eliminar',
  },
  en: {
    veritasQualityKicker: 'International Quality Certification Board',
    veritasQualityIntro:
      'Accreditation of quality standards, traceability, and operational excellence for companies, schools, and businesses seeking our official seal.',
    veritasCards: [
      {
        title: 'Purchase Quality Certification',
        desc: 'Acquire formal evaluation and usage rights for the official Lykke Veritas International Board seal for your facilities, services, or products.',
        cta: 'Purchase',
        action: 'Purchase Quality Certification — Lykke Veritas International Board',
      },
      {
        title: 'Start Evaluation Process',
        desc: 'Register your company for step-by-step documentary and operational audit with our technical evaluation committee.',
        cta: 'Order this service',
        action: 'Start Evaluation Process — Lykke Veritas International Board',
      },
      {
        title: 'Basic International Process',
        desc: '1) Application & initial assessment → 2) Documentation & process verification → 3) Issuance of the QR-verifiable seal valid for 2 years.',
        cta: 'Add a business partnership',
        action: 'Quality Guide & Partnership — Lykke Veritas International Board',
      },
    ],
    sigKicker: 'Digital Security & Backing Division',
    sigTitle: 'Get Your Electronic Signature',
    sigIntro:
      'Issuance, cryptographic backing, verifiable QR code, and international custody at the most competitive market price.',
    sigTabs: {
      tech: 'Technical overview, backing & validity',
      b2: 'Get Electronic Signature B2',
      qr: 'Get Electronic Signature with QR',
      adv: 'Get Advanced Electronic Signature',
    },
    sigCards: [
      {
        title: 'Technical Explanation',
        body: 'Every electronic signature issued generates a unique SHA-256 cryptographic fingerprint linked to the holder and exact issuance timestamp. Any later edit invalidates the match immediately.',
      },
      {
        title: 'Why do you need our backing?',
        body: 'Prevent fraud, identity theft, and disputes over contracts, letters, or diplomas. We store your verification record and QR code in secure custody so clients and partners can verify anytime.',
      },
      {
        title: 'Most competitive international pricing',
        body: 'Compared with slow, expensive traditional providers, we offer fast online activation with highly competitive pricing for individuals, founders, SMBs, and enterprises worldwide.',
      },
      {
        title: 'International validity & interoperability',
        body: 'Aligned with international integrity and non-repudiation principles for electronic records, our B2, QR, and Advanced signatures provide verifiable technical evidence globally.',
      },
    ],
    sigConsultBtn: 'Request Advice / Quote',
    sigConsultTopic: 'Technical Inquiry — Electronic Signature',
    sigLabBtn: 'Open Issuance & QR Custody Lab',
    sigAcquirePrefix: 'Acquire',
    sigTiers: [
      {
        id: 'b2',
        name: 'Electronic Signature B2',
        price: 'From $35 USD',
        desc: 'Verifiable digital identity and SHA-256 cryptographic fingerprint backing contracts, letters, and records.',
      },
      {
        id: 'qr',
        name: 'Electronic Signature with QR Code',
        price: 'From $49 USD',
        desc: 'Instant QR seal scannable from any device to verify authenticity and ownership immediately.',
      },
      {
        id: 'adv',
        name: 'Advanced Electronic Signature',
        price: 'From $79 USD',
        desc: 'Expanded corporate backing with extended custody for executives, representatives, and international agreements.',
      },
    ],
    academic: {
      'business-school': {
        kicker: 'Executive Education',
        title: 'Lykke Global Business School',
        body: 'Practical programs in business management, finance, global trade, consultative sales, entrepreneurship, and innovation for all career levels.',
        cta: 'Enter the Business School',
      },
      'language-academy': {
        kicker: 'idiomas.lykkeglobal.com',
        title: 'Lykke Global Language Academy',
        body: 'Communicative training in English, Spanish, French, Italian, and Portuguese tailored for business, A1–C2 exams, and international careers.',
        cta: 'Apply to Language Academy',
      },
      'intensive-courses': {
        kicker: 'Accelerated Format',
        title: 'Intensive & Super-Intensive Courses',
        body: 'Fast-track specialization paths for professionals and companies needing verifiable results in weeks.',
        cta: 'Enroll in Intensive Course',
      },
      equivalency: {
        kicker: 'Experience Recognition',
        title: 'Join & Equivalency',
        body: 'If you have prior work experience, training, or unfinished studies, we evaluate your background toward an official technical credential.',
        cta: 'Start Equivalency Review',
      },
      'finish-education': {
        kicker: 'Academic Continuity',
        title: 'Finish Your Training & Business Professionalization',
        body: 'Complete your academic and executive goals combining modular courses, virtual mentoring, and competency accreditation.',
        cta: 'Get Personalized Guidance',
      },
      'acquire-credential': {
        kicker: 'Document Backing',
        title: 'Acquire Your Official Credential',
        body: 'Digital and printed credentials featuring a unique online-verifiable code built to strengthen your CV and global profile.',
        cta: 'Request My Credential',
      },
      'intl-certification': {
        kicker: 'Global Accreditation',
        title: 'International Certification',
        body: 'Workforce competency and specialization certificates backed internationally and searchable in our public QR registry.',
        cta: 'Buy International Certification',
      },
      'apostille-certification': {
        kicker: 'International Processing',
        title: 'Certification with Homologation & Apostille',
        body: 'International backing support with optional academic homologation and apostille services under active treaties.',
        cta: 'Inquire About Homologation & Apostille',
      },
    },
    equivFormBtn: 'Technical Equivalency Form',
    subdomainsKicker: 'Software & IT · Digital Assets',
    subdomainsTitle: 'Acquire Your Subdomain',
    subdomainsIntro:
      'Technology service from our Software & IT division: strategic subdomains under lykkeglobal.com to launch your project, portal, or brand.',
    clauseLabel: 'Acceptable Use & Right of Revocation:',
    clauseBody:
      'Lykke Global Studio Professional Training & Services Group LLC reserves the right to suspend or revoke any assigned subdomain for misuse, spam, unlawful activity that harms the main domain (lykkeglobal.com) or its reputation, or non-payment.',
    subdomainBtn: 'Acquire Subdomain',
    otherIntro:
      'Division dedicated to international trade ventures, brand representation, specialized product lines, and custom commercial projects outside standard catalogs.',
    otherItems: [
      {
        title: 'International Trade & Product Distribution',
        desc: 'Trade linkage, goods distribution, and sales-channel growth across the Americas and Europe.',
        cta: 'Order this service',
      },
      {
        title: 'Brand Representation & Private Label',
        desc: 'Commercial representation for brands, specialty goods, and private-label development for emerging markets.',
        cta: 'Order this service',
      },
      {
        title: 'Special Commercial Projects & Sourcing',
        desc: 'Supplier sourcing, B2B negotiation, and custom commercial deal structuring on demand.',
        cta: 'Purchase',
      },
      {
        title: 'Joint Ventures & New Market Entry',
        desc: 'Operational co-investment and strategic launch of new international business units.',
        cta: 'Add a business partnership',
      },
    ],
    groupTitle: 'Group Portals',
    groupSub: 'Operating divisions and subdomains within Lykke Global Group.',
    addProject: 'Add Project',
    openPortal: 'Open portal',
    remove: 'Delete',
  },
  fr: {
    veritasQualityKicker: 'Organisme International de Certification Qualité',
    veritasQualityIntro:
      'Accréditation des normes de qualité, traçabilité et excellence opérationnelle pour entreprises, écoles et commerces souhaitant notre sceau officiel.',
    veritasCards: [
      {
        title: 'Acheter la Certification Qualité',
        desc: 'Acquérez l’évaluation formelle et le droit d’usage du sceau officiel Lykke Veritas International Board pour vos installations ou services.',
        cta: 'Acheter',
        action: 'Achat Certification Qualité — Lykke Veritas International Board',
      },
      {
        title: 'Lancer le Processus d’Évaluation',
        desc: 'Inscrivez votre entreprise pour un audit documentaire et opérationnel étape par étape avec notre comité technique.',
        cta: 'Commander le service',
        action: 'Lancer l’évaluation — Lykke Veritas International Board',
      },
      {
        title: 'Processus International de Base',
        desc: '1) Demande et diagnostic initial → 2) Vérification documentaire → 3) Émission du sceau vérifiable QR valable 2 ans.',
        cta: 'Ajouter un partenariat commercial',
        action: 'Guide et Alliance Qualité — Lykke Veritas International Board',
      },
    ],
    sigKicker: 'Division Sécurité et Protection Numérique',
    sigTitle: 'Obtenir votre Signature Électronique',
    sigIntro:
      'Émission, empreinte cryptographique, QR code vérifiable et conservation internationale au prix le plus compétitif du marché.',
    sigTabs: {
      tech: 'Explication technique, soutien et validité',
      b2: 'Acquérir Signature Électronique B2',
      qr: 'Acquérir Signature Électronique avec QR',
      adv: 'Acquérir Signature Électronique Avancée',
    },
    sigCards: [
      {
        title: 'Explication Technique',
        body: 'Chaque signature génère une empreinte cryptographique SHA-256 unique liée au titulaire et à l’horodatage exact. Toute modification ultérieure invalide instantanément la correspondance.',
      },
      {
        title: 'Pourquoi notre accompagnement ?',
        body: 'Évitez fraudes, usurpations et contestations de contrats ou diplômes. Nous conservons le registre et le QR code en toute sécurité pour une vérification permanente.',
      },
      {
        title: 'Tarif international le plus compétitif',
        body: 'Face aux prestataires lents et coûteux, nous proposons une activation rapide en ligne à des tarifs très compétitifs pour particuliers, PME et groupes.',
      },
      {
        title: 'Validité et interopérabilité internationale',
        body: 'Alignée sur les principes internationaux d’intégrité et de non-répudiation, notre signature B2, QR et Avancée fournit une preuve technique vérifiable partout.',
      },
    ],
    sigConsultBtn: 'Demander Conseil / Devis',
    sigConsultTopic: 'Conseil Technique — Signature Électronique',
    sigLabBtn: 'Ouvrir le Laboratoire d’Émission QR',
    sigAcquirePrefix: 'Acquérir',
    sigTiers: [
      {
        id: 'b2',
        name: 'Signature Électronique B2',
        price: 'Dès 35 $ USD',
        desc: 'Identité numérique vérifiable et empreinte SHA-256 pour contrats, lettres et dossiers.',
      },
      {
        id: 'qr',
        name: 'Signature Électronique avec QR',
        price: 'Dès 49 $ USD',
        desc: 'Sceau QR scannable instantanément depuis tout appareil pour vérifier l’authenticité.',
      },
      {
        id: 'adv',
        name: 'Signature Électronique Avancée',
        price: 'Dès 79 $ USD',
        desc: 'Soutien corporate élargi avec conservation étendue pour directions et accords internationaux.',
      },
    ],
    academic: {
      'business-school': {
        kicker: 'Formation Exécutive',
        title: 'École de Commerce Lykke Global',
        body: 'Programmes pratiques en management, finance, commerce international, vente consultative et entrepreneuriat à tous les niveaux.',
        cta: 'Accéder à l’École de Commerce',
      },
      'language-academy': {
        kicker: 'idiomas.lykkeglobal.com',
        title: 'Académie de Langues Lykke Global',
        body: 'Formation communicative en anglais, espagnol, français, italien et portugais axée affaires et examens A1–C2.',
        cta: 'S’inscrire en Langues',
      },
      'intensive-courses': {
        kicker: 'Format Accéléré',
        title: 'Cours Intensifs et Super-Intensifs',
        body: 'Parcours rapides de spécialisation pour professionnels et entreprises visant des résultats concrets en quelques semaines.',
        cta: 'Rejoindre un Cours Intensif',
      },
      equivalency: {
        kicker: 'Valorisation de l’Expérience',
        title: 'Adhésion et Équivalences',
        body: 'Si vous avez une expérience professionnelle ou des études interrompues, nous évaluons vos acquis vers un diplôme technique officiel.',
        cta: 'Lancer l’étude d’équivalence',
      },
      'finish-education': {
        kicker: 'Continuité Académique',
        title: 'Terminez votre Formation et Professionnalisation',
        body: 'Atteignez vos objectifs académiques et exécutifs en combinant modules, mentorat virtuel et accréditation.',
        cta: 'Recevoir un accompagnement',
      },
      'acquire-credential': {
        kicker: 'Preuve Documentaire',
        title: 'Obtenez votre Certificat Officiel',
        body: 'Certificats numériques et imprimés dotés d’un code unique vérifiable en ligne pour valoriser votre CV.',
        cta: 'Demander mon certificat',
      },
      'intl-certification': {
        kicker: 'Accréditation Mondiale',
        title: 'Certification Internationale',
        body: 'Certificats de compétences professionnelles adossés à notre registre public de vérification QR.',
        cta: 'Acheter la Certification Internationale',
      },
      'apostille-certification': {
        kicker: 'Démarche Internationale',
        title: 'Certification avec Homologation et Apostille',
        body: 'Accompagnement international avec option d’homologation académique et d’apostille selon les traités en vigueur.',
        cta: 'Consulter Homologation & Apostille',
      },
    },
    equivFormBtn: 'Formulaire Technique d’Équivalence',
    subdomainsKicker: 'Logiciels & IT · Actifs Numériques',
    subdomainsTitle: 'Acquérir votre Sous-domaine',
    subdomainsIntro:
      'Service technologique de notre division Logiciels & IT : sous-domaines stratégiques sous lykkeglobal.com pour lancer votre projet ou marque.',
    clauseLabel: 'Clause d’Usage Acceptable et Droit de Révocation :',
    clauseBody:
      'Lykke Global Studio Professional Training & Services Group LLC se réserve le droit de suspendre ou retirer tout sous-domaine en cas d’usage abusif, spam, activité illégale nuisant au domaine principal (lykkeglobal.com) ou défaut de paiement.',
    subdomainBtn: 'Acquérir ce sous-domaine',
    otherIntro:
      'Branche dédiée au commerce international, à la représentation de marques, aux gammes spécialisées et aux projets sur mesure.',
    otherItems: [
      {
        title: 'International Trade & Product Distribution',
        desc: 'Mise en relation commerciale, distribution et développement de canaux entre les Amériques et l’Europe.',
        cta: 'Commander le service',
      },
      {
        title: 'Brand Representation & Private Label',
        desc: 'Représentation de marques et développement de marques propres pour les marchés émergents.',
        cta: 'Commander le service',
      },
      {
        title: 'Special Commercial Projects & Sourcing',
        desc: 'Recherche de fournisseurs, négociation B2B et structuration d’opérations commerciales sur demande.',
        cta: 'Acheter',
      },
      {
        title: 'Joint Ventures & New Market Entry',
        desc: 'Co-investissement opérationnel et ouverture stratégique de nouvelles unités internationales.',
        cta: 'Ajouter un partenariat commercial',
      },
    ],
    groupTitle: 'Portails du Groupe',
    groupSub: 'Divisions et sous-domaines opérationnels de Lykke Global Group.',
    addProject: 'Ajouter un Projet',
    openPortal: 'Ouvrir le portail',
    remove: 'Supprimer',
  },
  it: {
    veritasQualityKicker: 'Ente Internazionale di Certificazione Qualità',
    veritasQualityIntro:
      'Accreditamento degli standard di qualità, tracciabilità ed eccellenza operativa per aziende, scuole e attività commerciali con il nostro sigillo ufficiale.',
    veritasCards: [
      {
        title: 'Acquista Certificazione di Qualità',
        desc: 'Acquisisci la valutazione formale e il diritto d’uso del sigillo ufficiale Lykke Veritas International Board per sedi, servizi o prodotti.',
        cta: 'Acquista',
        action: 'Acquisto Certificazione Qualità — Lykke Veritas International Board',
      },
      {
        title: 'Avvia Processo di Valutazione',
        desc: 'Registra la tua azienda per un audit documentale e operativo passo dopo passo con il nostro comitato tecnico.',
        cta: 'Richiedi il servizio',
        action: 'Avvio Valutazione — Lykke Veritas International Board',
      },
      {
        title: 'Processo Base Internazionale',
        desc: '1) Domanda e diagnosi iniziale → 2) Verifica documentale → 3) Rilascio del sigillo verificabile via QR valido 2 anni.',
        cta: 'Aggiungi una partnership commerciale',
        action: 'Guida e Alleanza Qualità — Lykke Veritas International Board',
      },
    ],
    sigKicker: 'Divisione Sicurezza e Tutela Digitale',
    sigTitle: 'Ottieni la tua Firma Elettronica',
    sigIntro:
      'Emissione, impronta crittografica, QR code verificabile e custodia internazionale al prezzo più competitivo del mercato.',
    sigTabs: {
      tech: 'Spiegazione tecnica, tutela e validità',
      b2: 'Acquista Firma Elettronica B2',
      qr: 'Acquista Firma Elettronica con QR',
      adv: 'Acquista Firma Elettronica Avanzata',
    },
    sigCards: [
      {
        title: 'Spiegazione Tecnica',
        body: 'Ogni firma genera un’impronta crittografica SHA-256 univoca collegata al titolare e al timestamp esatto di emissione. Ogni modifica successiva invalida immediatamente la corrispondenza.',
      },
      {
        title: 'Perché scegliere la nostra tutela?',
        body: 'Evita frodi, furti d’identità e contestazioni su contratti, lettere o diplomi. Conserviamo il registro e il codice QR in sicurezza per la verifica continua.',
      },
      {
        title: 'Prezzo internazionale più competitivo',
        body: 'Rispetto a fornitori lenti e costosi, offriamo attivazione rapida online a tariffe altamente competitive per privati, PMI e imprese.',
      },
      {
        title: 'Validità e interoperabilità internazionale',
        body: 'Allineata ai principi internazionali di integrità e non ripudio, la nostra firma B2, QR e Avanzata fornisce prova tecnica verificabile ovunque.',
      },
    ],
    sigConsultBtn: 'Richiedi Consulenza / Preventivo',
    sigConsultTopic: 'Consulenza Tecnica — Firma Elettronica',
    sigLabBtn: 'Apri Laboratorio Emissione e Custodia QR',
    sigAcquirePrefix: 'Acquista',
    sigTiers: [
      {
        id: 'b2',
        name: 'Firma Elettronica B2',
        price: 'Da $35 USD',
        desc: 'Identità digitale verificabile e impronta SHA-256 per contratti, lettere e fascicoli.',
      },
      {
        id: 'qr',
        name: 'Firma Elettronica con Codice QR',
        price: 'Da $49 USD',
        desc: 'Sigillo QR scansionabile da qualsiasi dispositivo per verificare subito autenticità e titolarità.',
      },
      {
        id: 'adv',
        name: 'Firma Elettronica Avanzata',
        price: 'Da $79 USD',
        desc: 'Tutela aziendale estesa con custodia prolungata per direzioni, rappresentanze e accordi internazionali.',
      },
    ],
    academic: {
      'business-school': {
        kicker: 'Formazione Esecutiva',
        title: 'Business School Lykke Global',
        body: 'Programmi pratici di gestione aziendale, finanza, commercio internazionale, vendita consulenziale e imprenditorialità per ogni livello.',
        cta: 'Accedi alla Business School',
      },
      'language-academy': {
        kicker: 'idiomas.lykkeglobal.com',
        title: 'Accademia di Lingue Lykke Global',
        body: 'Formazione comunicativa in inglese, spagnolo, francese, italiano e portoghese orientata al business e agli esami A1–C2.',
        cta: 'Iscriviti all’Accademia Lingue',
      },
      'intensive-courses': {
        kicker: 'Modalità Accelerata',
        title: 'Corsi Intensivi e Super Intensivi',
        body: 'Percorsi rapidi di specializzazione per professionisti e aziende che cercano risultati verificabili in poche settimane.',
        cta: 'Iscriviti al Corso Intensivo',
      },
      equivalency: {
        kicker: 'Riconoscimento Esperienza',
        title: 'Adesione ed Equivalenze',
        body: 'Se possiedi esperienza lavorativa o studi non completati, valutiamo il tuo percorso per una credenziale tecnica ufficiale.',
        cta: 'Avvia Valutazione Equivalenza',
      },
      'finish-education': {
        kicker: 'Continuità Accademica',
        title: 'Completa la tua Formazione e Professionalizzazione',
        body: 'Raggiungi i tuoi obiettivi combinando corsi modulari, tutoring virtuale e accreditamento delle competenze.',
        cta: 'Ricevi Consulenza Personalizzata',
      },
      'acquire-credential': {
        kicker: 'Tutela Documentale',
        title: 'Ottieni la tua Credenziale Ufficiale',
        body: 'Credenziali digitali e stampate con codice univoco verificabile online per rafforzare il tuo profilo internazionale.',
        cta: 'Richiedi la mia Credenziale',
      },
      'intl-certification': {
        kicker: 'Accreditamento Globale',
        title: 'Certificazione Internazionale',
        body: 'Certificati di competenze professionali con supporto internazionale e verifica pubblica via codice QR.',
        cta: 'Acquista Certificazione Internazionale',
      },
      'apostille-certification': {
        kicker: 'Pratica Internazionale',
        title: 'Certificazione con Omologazione e Apostille',
        body: 'Supporto internazionale con opzione di omologazione accademica e apostille secondo le convenzioni vigenti.',
        cta: 'Info Omologazione e Apostille',
      },
    },
    equivFormBtn: 'Modulo Tecnico Equivalenze',
    subdomainsKicker: 'Software e IT · Asset Digitali',
    subdomainsTitle: 'Acquisisci il tuo Sottodominio',
    subdomainsIntro:
      'Servizio tecnologico della nostra divisione Software e IT: sottodomini strategici sotto lykkeglobal.com per lanciare il tuo progetto o marchio.',
    clauseLabel: 'Clausola d’Uso Accettabile e Diritto di Revoca:',
    clauseBody:
      'Lykke Global Studio Professional Training & Services Group LLC si riserva il diritto di sospendere o revocare qualsiasi sottodominio per uso improprio, spam, fini illegali dannosi per il dominio principale (lykkeglobal.com) o mancato pagamento.',
    subdomainBtn: 'Acquisisci Sottodominio',
    otherIntro:
      'Ramo dedicato a iniziative commerciali internazionali, rappresentanza di marchi, linee specializzate e progetti aziendali su misura.',
    otherItems: [
      {
        title: 'International Trade & Product Distribution',
        desc: 'Collegamento commerciale, distribuzione merci e sviluppo canali tra Americhe ed Europa.',
        cta: 'Richiedi il servizio',
      },
      {
        title: 'Brand Representation & Private Label',
        desc: 'Rappresentanza di brand, prodotti specialistici e sviluppo private label per mercati emergenti.',
        cta: 'Richiedi il servizio',
      },
      {
        title: 'Special Commercial Projects & Sourcing',
        desc: 'Ricerca fornitori, negoziazione B2B e strutturazione di operazioni commerciali su richiesta.',
        cta: 'Acquista',
      },
      {
        title: 'Joint Ventures & New Market Entry',
        desc: 'Co-investimento operativo e apertura strategica di nuove unità di business internazionali.',
        cta: 'Aggiungi una partnership commerciale',
      },
    ],
    groupTitle: 'Portali del Gruppo',
    groupSub: 'Divisioni e sottodomini operativi di Lykke Global Group.',
    addProject: 'Aggiungi Progetto',
    openPortal: 'Apri portale',
    remove: 'Elimina',
  },
} as const;

export const LANG_NAMES: Record<Lang, string> = {
  es: 'Español',
  en: 'English',
  fr: 'Français',
  it: 'Italiano',
};
