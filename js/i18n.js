// ==========================================================================
// BADDGROUP — FULL WEBSITE ES <-> EN TRANSLATION ENGINE
// ==========================================================================

const LANG_STORAGE_KEY = 'baddgroup_lang_v1';

const ES_TO_EN = new Map([
  ['Baddgroup | Agencia de Software a Medida, Inteligencia Artificial & Desarrollo Web', 'Baddgroup | Custom Software Agency, Applied AI & Web Development'],
  ['SOFTWARE • IA • TECH', 'SOFTWARE • AI • TECH'],
  ['Servicios', 'Services'],
  ['¿Es para ti?', 'Is It For You?'],
  ['Proyectos', 'Projects'],
  ['Hotelería', 'Hospitality'],
  ['Proceso', 'Process'],
  ['Testimonios', 'Testimonials'],
  ['Contacto', 'Contact'],
  ['Azul Petróleo (Default)', 'Petrol Blue (Default)'],
  ['Verde Botella', 'Forest Green'],
  ['Terracota', 'Terracotta'],
  ['Disponible para proyectos · Buenos Aires & Remoto', 'Available for projects · Buenos Aires & Remote'],
  ['Desarrollo de', 'Custom'],
  ['software a medida', 'software development'],
  ['e inteligencia artificial para potenciar negocios reales.', '& applied artificial intelligence to scale real businesses.'],
  ['acompañamos a empresas, startups y profesionales a digitalizar su operatoria con sistemas rápidos, herramientas de IA aplicada y plataformas web de alto impacto.', 'we help companies, startups, and professionals digitize operations with fast systems, applied AI tools, and high-impact web platforms.'],
  ['Sin plantillas genéricas, sin costos mensuales cautivos y con trato directo.', 'No generic templates, no captive monthly fees, and direct engineering contact.'],
  ['Iniciar una consulta directa', 'Start a direct inquiry'],
  ['Ver proyectos destacados ↓', 'View featured projects ↓'],
  ['100% Código a Medida', '100% Custom Code'],
  ['Adaptado a tu modelo de trabajo exacto, sin limitaciones de plantillas rígidas.', 'Tailored to your exact workflow without rigid template limitations.'],
  ['Cero Cuotas Mensuales', 'Zero Monthly Fees'],
  ['Pago único por desarrollo. El sistema y la web son de tu propiedad de forma definitiva.', 'One-time development payment. You own your system and website permanently.'],
  ['Trato Directo & Criterio', 'Direct Engineering & Criteria'],
  ['Hablás mano a mano con quien diseña y programa cada detalle de tu solución.', 'Work directly with the engineer designing and building every detail of your solution.'],
  ['Servicios Especializados', 'Specialized Services'],
  ['Tecnología aplicada a resolver problemas comerciales reales', 'Technology applied to solve real commercial bottlenecks'],
  ['Desarrollo activos digitales que ahorran horas de tareas operativas y multiplican las oportunidades de venta de tu negocio.', 'We build digital assets that save hours of operational work and multiply your business sales opportunities.'],
  ['Software & Sistemas a Medida', 'Custom Software & Systems'],
  ['Ideal para: Empresas con procesos manuales en Excel o papel', 'Ideal for: Companies still running on manual spreadsheets or paper'],
  ['Desarrollo de sistemas internos, CRMs con menú lateral, paneles administrativos y aplicaciones de escritorio para centralizar y ordenar toda tu operación.', 'Internal management systems, CRMs, admin dashboards, and desktop/web apps to centralize and organize your entire operation.'],
  ['Control de inventario, stock en tiempo real y punto de venta rápido.', 'Real-time inventory control, stock auditing, and fast POS.'],
  ['Gestión de clientes, agendas, contratos y cobranzas periódicas.', 'Client management, schedules, contracts, and recurring billing.'],
  ['Libro de caja bimonetario (USD / ARS) y liquidación de comisiones.', 'Multi-currency cashbook (USD / EUR / ARS) and commission tracking.'],
  ['Base de datos segura en la nube accesible desde cualquier dispositivo.', 'Secure cloud database accessible from any device.'],
  ['Desarrollo Web Comercial', 'Commercial Web Development'],
  ['Ideal para: Profesionales y marcas que buscan prestigio y ventas', 'Ideal for: Brands and professionals seeking authority and direct sales'],
  ['Sitios web corporativos y landing pages diseñadas específicamente para transmitir solidez institucional y canalizar consultas calificadas directo a tu WhatsApp o correo.', 'Corporate websites and landing pages engineered to convey institutional trust and route qualified leads directly to WhatsApp or email.'],
  ['Catálogos interactivos con filtros dinámicos y fichas de producto.', 'Interactive catalogs with dynamic filters and detail views.'],
  ['Velocidad de carga sub-segundo optimizada para celulares y 4G.', 'Sub-second load speeds optimized for mobile devices.'],
  ['Botones de WhatsApp inteligentes con mensaje preconfigurado por ítem.', 'Smart WhatsApp buttons with pre-filled context per item.'],
  ['Estructura semántica preparada para posicionamiento SEO en Google.', 'Semantic structure ready for Google SEO ranking.'],
  ['Inteligencia Artificial Aplicada', 'Applied Artificial Intelligence'],
  ['Ideal para: Negocios que quieren automatizar ventas, atención y procesos', 'Ideal for: Businesses automating sales, support, and workflows'],
  ['Implementación de agentes autónomos, asistentes comerciales con IA para WhatsApp y automatizaciones avanzadas que operan 24/7 sin descanso ni errores.', 'Autonomous agents, AI sales assistants for WhatsApp, and advanced automations running 24/7 without errors.'],
  ['Agentes y chatbots de WhatsApp entrenados con catálogo, precios y preguntas frecuentes.', 'WhatsApp AI agents trained on your catalog, pricing, and FAQs.'],
  ['Automatización de flujos con n8n, APIs de OpenAI, Claude y webhooks en tiempo real.', 'Workflow automation with n8n, OpenAI/Claude APIs, and real-time webhooks.'],
  ['Procesamiento inteligente de facturas, presupuestos, contratos y planillas complejas.', 'Intelligent parsing of invoices, quotes, contracts, and spreadsheets.'],
  ['Integración de modelos generativos directo dentro de tus sistemas CRM y paneles internos.', 'Direct integration of generative AI inside your CRM and internal panels.'],
  ['Asesoría & Consultoría Digital', 'Digital Advisory & Consulting'],
  ['Ideal para: Quienes necesitan criterio técnico antes de invertir', 'Ideal for: Teams needing technical clarity before investing'],
  ['Acompañamiento estratégico para evaluar herramientas, automatizar procesos repetitivos y tomar decisiones técnicas que ahorren presupuesto y dolores de cabeza.', 'Strategic guidance to evaluate tools, automate repetitive tasks, and make technical decisions that save budget.'],
  ['Diagnóstico de cuellos de botella en la operatoria actual de tu negocio.', 'Diagnosis of operational bottlenecks in your current workflow.'],
  ['Selección del stack tecnológico óptimo según tus objetivos y presupuesto.', 'Optimal tech-stack selection aligned with your goals and budget.'],
  ['Capacitación personalizada para vos o tu equipo en cada herramienta.', 'Personalized onboarding and training for you and your team.'],
  ['Estrategia de independencia tecnológica para no quedar atado a terceros.', 'Tech-independence strategy so you are never locked into third parties.'],
  ['Soluciones diseñadas para quienes valoran la solvencia técnica', 'Solutions built for teams that value technical excellence'],
  ['Trabajo con fundadores, empresas y equipos que necesitan resultados concretos, código limpio y trato directo sin intermediarios.', 'We partner with founders, businesses, and teams who need concrete results, clean code, and zero middlemen.'],
  ['01 · Fase Inicial', '01 · Early Stage'],
  ['Desde fase pre-seed, seed o pre-Series A que necesitan su primer MVP.', 'Pre-seed, seed, or pre-Series A teams needing their first production MVP.'],
  ['Desarrollo ágil de producto mínimo viable (MVP) listo para validar con clientes.', 'Agile MVP development ready to validate with paying customers.'],
  ['Arquitectura moderna y sólida preparada para rondas de inversión y tracción.', 'Modern, resilient architecture built for investor due diligence and traction.'],
  ['Tiempos récord de salida al mercado sin deudas técnicas que frenen el crecimiento.', 'Fast time-to-market without technical debt slowing down growth.'],
  ['02 · Liderazgo', '02 · Leadership'],
  ['Fundadores', 'Founders'],
  ['Buscando un partner confiable altamente técnico y especializado.', 'Looking for a reliable, highly specialized technical partner.'],
  ['Comunicación directa con el programador sin ejecutivos de cuentas en el medio.', 'Direct communication with the lead engineer—no account managers in between.'],
  ['Criterio de negocio: cada funcionalidad responde a métricas y rentabilidad real.', 'Business-first mindset: every feature ties to real metrics and ROI.'],
  ['Compromiso de entrega en plazos exactos con presupuestos cerrados y transparentes.', 'On-time delivery commitment with transparent, fixed-scope pricing.'],
  ['03 · Crecimiento', '03 · Growth'],
  ['Que quieren reescalar o refactorizar su plataforma actual.', 'Ready to scale or refactor their existing platform.'],
  ['Optimización de bases de datos y reducción de tiempos de carga en segundos críticos.', 'Database optimization and load-time reduction in critical user flows.'],
  ['Refactorización modular para desacoplar sistemas rígidos e integrar APIs potentes.', 'Modular refactoring to decouple legacy bottlenecks and integrate APIs.'],
  ['Eliminación de cuellos de botella para absorber aumentos de tráfico y transacciones.', 'Bottleneck removal to handle surges in traffic and transactions.'],
  ['04 · Consolidación', '04 · Enterprise'],
  ['Grandes empresas o corporaciones', 'Established Businesses & Enterprises'],
  ['Negocios que buscan modernizar sistemas legacy, automatizar y construir herramientas a medida.', 'Organizations modernizing legacy tools, automating ops, and building custom software.'],
  ['Digitalización de flujos operativos complejos que hoy dependen de planillas desbordadas.', 'Digitization of complex workflows currently trapped in overgrown spreadsheets.'],
  ['Paneles y CRMs internos a medida con estricto control de accesos, roles y seguridad.', 'Custom internal dashboards & CRMs with strict role-based access control.'],
  ['Propiedad intelectual 100% de la empresa, sin cuotas cautivas ni licencias mensuales eternas.', '100% IP ownership with zero captive subscriptions or perpetual license fees.'],
  ['Metodología & Proceso', 'Methodology & Process'],
  ['Un camino ordenado, transparente y sin sorpresas', 'A clear, transparent process with zero surprises'],
  ['Sabés con exactitud qué se está construyendo, en qué etapa estamos y cuándo se pone en marcha cada módulo.', 'You always know what is being built, which milestone we are in, and when each module goes live.'],
  ['Relevamiento & Diagnóstico', 'Discovery & Diagnosis'],
  ['Analizamos en profundidad tu negocio, tus clientes y tus puntos de dolor para definir la solución exacta que realmente necesitas.', 'We analyze your business, guests/customers, and pain points to scope the exact solution you need.'],
  ['Propuesta & Alcance Cerrado', 'Fixed-Scope Proposal'],
  ['Recibís un presupuesto cerrado con plazos claros y diseño acordado. Cero costos ocultos ni adicionales sorpresa a mitad de camino.', 'You receive a fixed quote with clear timelines and agreed design. Zero hidden fees.'],
  ['Desarrollo Iterativo', 'Iterative Development'],
  ['Construyo por módulos con entregas intermedias en un servidor de prueba en vivo para que puedas validar y usar el avance paso a paso.', 'We build in modules with live staging previews so you can test and validate progress step by step.'],
  ['Entrega Llave en Mano', 'Turnkey Delivery'],
  ['Despliegue final, configuración de dominio y base de datos, capacitación personalizada y entrega con soporte continuo incluido.', 'Final deployment, domain & database setup, personalized team training, and ongoing support.'],
  ['Portfolio Seleccionado', 'Selected Portfolio'],
  ['Casos reales desarrollados a medida', 'Real custom-built case studies'],
  ['Una muestra de plataformas comerciales, sistemas de gestión y herramientas construidas para resolver necesidades concretas.', 'A selection of commercial platforms, management systems, and tools built for real businesses.'],
  ['Todos los desarrollos', 'All Projects'],
  ['Software & CRM a Medida', 'Custom Software & CRM'],
  ['Sitios Web Comerciales', 'Commercial Websites'],
  ['Deslizá con el dedo para ver más desarrollos', 'Swipe to explore more projects'],
  ['Sistema de Gestión Hotelera (PMS) + Web de Reservas Directas', 'Hotel Management System (PMS) + Direct Booking Website'],
  ['Solución llave en mano para hoteles boutique, cabañas y aparts. Publicá packs de noches y tarifas desde el Dashboard PMS y vendé directo en tu sitio web con 0% de comisiones OTA, upselling automático, control de habitaciones (Housekeeping) y métricas en tiempo real (Ocupación, ADR y RevPAR).', 'Turnkey solution for boutique hotels, chalets, and serviced apartments. Publish night packages and rates from the PMS Dashboard and sell directly on your website with 0% OTA commissions, automated upselling, Housekeeping status tracking, and real-time KPIs (Occupancy, ADR & RevPAR).'],
  ['Abrir Demo en Pantalla Completa ↗', 'Open Fullscreen Demo ↗'],
  ['Solicitar Demo para mi Hotel', 'Request a Demo for My Hotel'],
  ['● Demo Interactiva en Vivo — Cambiá entre Sitio Web y Panel PMS', '● Live Interactive Demo — Switch between Hotel Website & PMS Dashboard'],
  ['AGENCIA DE INGENIERÍA • IA', 'ENGINEERING & AI AGENCY'],
  ['Software a Medida · Agentes de IA · Plataformas Web', 'Custom Software · AI Agents · Web Platforms'],
  ['✔ Core: 100% Operativo · Latencia: <15ms', '✔ Core: 100% Operational · Latency: <15ms'],
  ['✦ Agentes IA WhatsApp: Activos 24/7', '✦ WhatsApp AI Agents: Active 24/7'],
  ['✦ Sistemas CRM: En producción sin abonos', '✦ CRM Systems: In production with zero subscriptions'],
  ['Operaciones & Leads Procesados', 'Operations & Leads Processed'],
  ['Código Propio sin Cuotas Cautivas', 'Own Codebase, Zero Captive Fees'],
  ['Agentes IA Autónomos en Tiempo Real', 'Real-Time Autonomous AI Agents'],
  ['Intermediarios: Trato Técnico Directo', 'Middlemen: Direct Engineering Contact'],
  ['Agentes WhatsApp', 'WhatsApp Agents'],
  ['Garantía Baddgroup: Tu software es 100% tuyo', 'Baddgroup Guarantee: Your software is 100% yours'],
  ['Sobre Baddgroup', 'About Baddgroup'],
  ['Criterio técnico, visión comercial y pasión por el software e IA bien construidos', 'Technical rigor, commercial vision, and passion for well-crafted software & AI'],
  ['somos una agencia de ingeniería y desarrollo tecnológico especializada en construir', 'we are an engineering and software development agency specialized in building'],
  ['software a medida, sistemas de gestión comercial y soluciones de inteligencia artificial aplicada', 'custom software, business management systems, and applied AI solutions'],
  ['diseñadas para resolver problemas reales de negocio, multiplicar oportunidades de venta y erradicar tareas manuales lentas.', 'designed to solve real business bottlenecks, grow direct revenue, and eliminate slow manual tasks.'],
  ['Nuestro diferencial como agencia no radica únicamente en escribir código estructurado y veloz: es nuestra visión comercial. Escuchamos a fundadores, profesionales y directores de empresa, comprendemos sus márgenes y cuellos de botella diarios, y creamos activos digitales que brindan orden administrativo, aumentan la rentabilidad y transmiten máxima solidez de marca.', 'Our edge is not just writing fast, structured code—it is our commercial mindset. We understand margins, daily bottlenecks, and guest/client journeys to build digital assets that increase profitability and brand authority.'],
  ['A diferencia de las agencias tradicionales con capas burocráticas y costos inflados,', 'Unlike traditional agencies with layers of bureaucracy and inflated retainers,'],
  ['en Baddgroup trabajás directamente con ingenieros de software y especialistas en IA desde el primer diagnóstico hasta el despliegue final', 'at Baddgroup you work directly with software engineers and AI specialists from initial discovery to final deployment'],
  ['. Además, creemos firmemente en la independencia: el software, las bases de datos y el código fuente te pertenecen en su totalidad, sin cuotas mensuales cautivas ni sorpresas.', '. Moreover, we believe in independence: the software, database, and source code belong 100% to you, with zero captive monthly fees.'],
  ['✦ Software a Medida Real', '✦ Truly Custom Software'],
  ['Sistemas que se adaptan con exactitud a tu circuito comercial, no al revés.', 'Systems tailored to your exact business workflow—never the other way around.'],
  ['✦ Inteligencia Artificial Aplicada', '✦ Applied Artificial Intelligence'],
  ['Agentes autónomos en WhatsApp y automatizaciones que operan 24/7 sin descanso.', 'Autonomous WhatsApp agents and automations operating 24/7.'],
  ['✦ Independencia Total', '✦ Full Independence'],
  ['Sin abonos obligatorios: la propiedad del código y tus datos es 100% tuya.', 'No mandatory retainers: 100% ownership of your code and data.'],
  ['✦ Alto Rendimiento & Seguridad', '✦ High Performance & Security'],
  ['Desarrollo nativo, interfaces ultra veloces y bases de datos robustas y escalables.', 'Native-speed interfaces and robust, scalable cloud databases.'],
  ['Validación Social', 'Social Proof'],
  ['Qué valoran los clientes de trabajar conmigo', 'What clients value about working with us'],
  ['La tranquilidad de contar con un profesional que cumple en tiempo, forma y criterio.', 'The peace of mind of working with a partner who delivers on time and with sound judgment.'],
  ['Transparencia Total', 'Full Transparency'],
  ['Preguntas Frecuentes', 'Frequently Asked Questions'],
  ['Respuestas claras a las dudas más habituales antes de iniciar un proyecto.', 'Clear answers to the most common questions before starting a project.'],
  ['¿Cobrás cuota mensual de mantenimiento?', 'Do you charge a monthly maintenance fee?'],
  ['No.', 'No.'],
  ['Me manejo con desarrollo a medida con pago único por proyecto. Vos sos dueño del 100% de tu web y de tu sistema. No cobro abonos mensuales obligatorios. Solo cubrís los costos de tu propio servidor o dominio si aplican (que son directos y mínimos), sin intermediarios cautivos.', 'We work on a one-time project fee. You own 100% of your website and system with no mandatory monthly subscriptions. You only cover your own direct hosting or domain costs if applicable.'],
  ['¿Cómo se maneja el diseño estético del sitio o sistema?', 'How is the visual design of the website or system handled?'],
  ['El diseño lo definís vos con total libertad. Vos elegís la paleta de colores, la tipografía, tu logotipo y la estructura de secciones que mejor represente a tu marca, y yo me encargo de plasmarlo con criterio visual y desarrollo técnico de alta calidad.', 'You have full creative freedom over colors, typography, logo, and structure, and we craft it with modern UI/UX standards and clean engineering.'],
  ['¿Cuánto tiempo demora el desarrollo de una web o software?', 'How long does it take to build a website or system?'],
  ['Un sitio web comercial o corporativo suele completarse entre 7 y 15 días hábiles. Un sistema de gestión interno o CRM a medida demora habitualmente entre 2 y 4 semanas, dependiendo de la cantidad de módulos y la complejidad de los procesos.', 'A commercial website is typically completed in 7–15 business days. A custom PMS, CRM, or ERP takes 2–4 weeks depending on module complexity.'],
  ['¿Cómo es la modalidad de pago?', 'How does payment work?'],
  ['Por hitos claros y transparentes: usualmente un 50% de anticipo para formalizar el inicio y reservar agenda, y el 50% restante contra entrega final, prueba en vivo y total conformidad del sistema en funcionamiento.', 'Clear, milestone-based payments: typically 50% upfront to kick off and reserve capacity, and 50% upon final live delivery and your full sign-off.'],
  ['¿Incluye capacitación para aprender a usar el sistema?', 'Does it include training to use the system?'],
  ['Sí, totalmente. Todos mis desarrollos incluyen una sesión de capacitación personalizada (presencial o por videollamada) para vos y tu equipo, garantizando que dominen cada pantalla y funcionalidad desde el primer día.', 'Yes, 100%. Every project includes a dedicated video-call training session for you and your staff so everyone masters every screen from day one.'],
  ['Contacto Directo', 'Direct Contact'],
  ['Hablemos sobre tu próximo proyecto', "Let's talk about your next project"],
  ['Contame qué necesitás resolver o potenciar y te respondo en el día con una primera devolución técnica y presupuesto estimado.', 'Tell us what you need to solve or scale and we will reply the same day with an initial technical assessment and estimate.'],
  ['WhatsApp Directo', 'Direct WhatsApp'],
  ['Escribir', 'Message'],
  ['Correo Electrónico', 'Email'],
  ['Copiar', 'Copy'],
  ['Ubicación & Cobertura', 'Location & Coverage'],
  ['Buenos Aires, Argentina (Atención a todo el país y exterior)', 'Buenos Aires, Argentina (Serving LATAM, Europe & Worldwide)'],
  ['Enviá tu consulta a nuestro correo', 'Send your inquiry to our email'],
  ['Tu Nombre o Empresa *', 'Your Name or Company *'],
  ['Tu Correo o WhatsApp *', 'Your Email or WhatsApp *'],
  ['¿Qué tipo de solución estás buscando?', 'What kind of solution are you looking for?'],
  ['Inteligencia Artificial Aplicada & Automatización', 'Applied Artificial Intelligence & Automation'],
  ['Software / CRM / Sistema de Gestión a Medida', 'Custom Software / CRM / Hotel PMS'],
  ['Sitio Web Comercial / Landing Page', 'Commercial Website / Direct Booking Site'],
  ['Ecosistema Completo (Web + Sistema de Gestión)', 'Complete Ecosystem (Website + Management System)'],
  ['Asesoría Tecnológica / Arquitectura', 'Tech Advisory / Architecture'],
  ['Otra consulta particular', 'Other inquiry'],
  ['Breve detalle de lo que necesitás resolver *', 'Brief description of what you need *'],
  ['Enviar consulta directamente a nuestro correo', 'Send inquiry directly to our email'],
  ['Desarrollo de software a medida, aplicaciones web, soluciones de IA aplicada y asesoría digital para empresas y profesionales que buscan resultados reales sin intermediarios.', 'Custom software development, web applications, applied AI solutions, and digital advisory for businesses seeking real results without middlemen.'],
  ['Navegación', 'Navigation'],
  ['Cómo Trabajo', 'How We Work'],
  ['Proyectos Destacados', 'Featured Projects'],
  ['Sobre Nosotros', 'About Us'],
  ['Redes & Contacto', 'Social & Contact'],
  ['WhatsApp Directo (+54 9 11 6113-2543)', 'Direct WhatsApp (+54 9 11 6113-2543)'],
  ['LinkedIn Profesional', 'LinkedIn Profile'],
  ['© 2026 Baddgroup · Todos los derechos reservados.', '© 2026 Baddgroup · All rights reserved.'],
  ['Desarrollado con criterio técnico y pasión tecnológica 🧉 · Buenos Aires, Argentina', 'Built with technical rigor and passion · Buenos Aires, Argentina'],
]);

const PROJECT_EN = {
  'baddgroup-hotel-pms': {
    title: 'Baddgroup Hospitality — PMS & Direct Booking Web',
    subtitle: 'Hotel Management System connected to Direct Booking Website with Night Packages',
    client: 'Boutique Hotels & Accommodations · Europe & LATAM',
    description:
      'All-in-one ecosystem for independent hotels: 0% commission direct booking website, live Night Packages builder, automated upselling (breakfast, spa, late check-out), Housekeeping board, and real-time KPIs (Occupancy, ADR & RevPAR).',
    impact: 'Save up to 18% in OTA commissions (Booking/Airbnb) with unified front-desk and web operations.',
  },
  'kane-inmobiliaria': {
    title: 'KANE Real Estate & Law Firm',
    subtitle: 'Real Estate Web Portal & Sidebar CRM System',
    client: 'Dr. Sabrina Smith Kane · CUCICBA #9633',
    description:
      'End-to-end digital ecosystem for a real estate broker and law firm. High-converting property portal with dynamic search and direct WhatsApp, integrated with a private CRM for leases, schedules, and multi-currency cashbook.',
    impact: 'Full independence from paid portals and complete operational control with zero monthly fees.',
  },
  'el-tano-automotores': {
    title: 'El Tano Motors',
    subtitle: 'Commercial Platform & Vehicle Catalog with Financing',
    client: 'Pre-owned Car Dealership · Buenos Aires',
    description:
      'High-speed dealership website designed to capture trade-in and financing leads. Includes featured slider, brand filters, spec sheets, and smart WhatsApp buttons pre-filled with the exact vehicle.',
    impact: 'Significant increase in qualified direct inquiries and regional brand authority.',
  },
  'sitiocel-erp': {
    title: 'Sitiocel — ERP & Point of Sale (POS)',
    subtitle: 'Desktop & Real-Time Commercial Management Software',
    client: 'Electronics, Spare Parts & Repair Store',
    description:
      'Ultra-fast application built to manage spare parts inventory, repair orders with live statuses, and counter POS billing backed by Supabase PostgreSQL.',
    impact: 'Eliminated paper spreadsheets, accelerated checkout under 30 seconds, and prevented stock errors.',
  },
  'caber-tattoo': {
    title: 'Caber Tattoo Studio',
    subtitle: 'Personal Brand Website & Smart WhatsApp Quote Builder',
    client: 'Tattoo & Body Art Studio',
    description:
      'Modern web platform featuring a categorized gallery with client-side image compression and an interactive quote builder that collects placement, size, and references before starting the WhatsApp chat.',
    impact: 'Automated lead qualification and faster quoting workflow.',
  },
  'finanzas-crm': {
    title: 'Finance & Performance System (SaaS)',
    subtitle: 'Administrative Control Panel & Multi-Currency Profitability',
    client: 'Proprietary Solution for SMBs & Professional Firms',
    description:
      'Financial dashboard tracking income, expenses, commissions, and USD/ARS balances with interactive charts and instant Excel (.xlsx) export.',
    impact: 'Complete cashflow visibility without rigid monthly accounting software subscriptions.',
  },
};

const originalTextNodes = new WeakMap();
const originalPlaceholders = new WeakMap();

export function getLang() {
  try {
    const saved = localStorage.getItem(LANG_STORAGE_KEY);
    if (saved === 'en' || saved === 'es') return saved;
  } catch {
    // ignore
  }
  return 'es';
}

export function translateProjectItem(project, lang) {
  if (lang !== 'en') return project;
  const tr = PROJECT_EN[project.id];
  if (!tr) return project;
  return { ...project, ...tr };
}

export function applyLanguage(lang) {
  try {
    localStorage.setItem(LANG_STORAGE_KEY, lang);
  } catch {
    // ignore
  }
  document.documentElement.lang = lang;

  // Update toggle label
  const toggleLabel = document.getElementById('lang-toggle-label');
  if (toggleLabel) {
    toggleLabel.textContent = lang === 'en' ? 'ES' : 'EN';
  }

  // Translate all text nodes
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
  let node;
  while ((node = walker.nextNode())) {
    const parent = node.parentElement;
    if (!parent || parent.tagName === 'SCRIPT' || parent.tagName === 'STYLE') continue;
    if (!originalTextNodes.has(node)) {
      originalTextNodes.set(node, node.nodeValue);
    }
    const orig = originalTextNodes.get(node);
    const trimmed = orig.trim();
    if (!trimmed) continue;

    if (lang === 'en') {
      const translated = ES_TO_EN.get(trimmed);
      if (translated) {
        node.nodeValue = orig.replace(trimmed, translated);
      }
    } else {
      node.nodeValue = orig;
    }
  }

  // Translate input/textarea placeholders
  document.querySelectorAll('input[placeholder], textarea[placeholder]').forEach((el) => {
    if (!originalPlaceholders.has(el)) {
      originalPlaceholders.set(el, el.getAttribute('placeholder'));
    }
    const orig = originalPlaceholders.get(el);
    if (lang === 'en') {
      const translated = ES_TO_EN.get(orig.trim());
      if (translated) el.setAttribute('placeholder', translated);
    } else {
      el.setAttribute('placeholder', orig);
    }
  });

  // Sync embedded Hotel Demo iframe & fullscreen link
  const iframe = document.getElementById('hotel-demo-iframe');
  if (iframe) {
    try {
      iframe.contentWindow?.postMessage({ lang }, '*');
    } catch {
      // ignore
    }
    const targetSrc = `/hotel-demo/index.html?lang=${lang}`;
    if (!iframe.getAttribute('src')?.includes(`lang=${lang}`)) {
      iframe.setAttribute('src', targetSrc);
    }
  }
  const fullLink = document.getElementById('hotel-demo-fullscreen-link');
  if (fullLink) {
    fullLink.setAttribute('href', `/hotel-demo/index.html?lang=${lang}`);
  }
}

export function initI18n(onLangChange) {
  const current = getLang();
  const btn = document.getElementById('lang-toggle-btn');
  if (btn) {
    btn.addEventListener('click', () => {
      const next = getLang() === 'en' ? 'es' : 'en';
      applyLanguage(next);
      if (onLangChange) onLangChange(next);
    });
  }
  if (current === 'en') {
    applyLanguage('en');
  }
}
