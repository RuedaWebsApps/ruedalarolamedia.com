export type FormLanguage = 'es' | 'en';

export interface StyleOption {
  id: 'minimalista' | 'elegante' | 'moderno' | 'corporativo' | 'creativo';
  title: string;
  desc: string;
  image: string;
}

export interface PageTypeOption {
  id: 'informativa' | 'landing' | 'corporativa' | 'no_seguro';
  title: string;
  desc: string;
}

export const FORM_BRAND = {
  name: 'Rueda la Rola Media',
  logoUrl: '/images/formulario/logo-color.webp',
  primaryColor: '#A21E7E',
  accentColor: '#D81684',
  instagram: 'https://www.instagram.com/ruedalarolamedia/',
  instagramHandle: '@ruedalarolamedia',
  whatsappNumber: '14694286018',
  whatsappDisplay: '+1 (469) 428-6018',
  submitUrl:
    'https://script.google.com/macros/s/AKfycbwQDv6r1ihDxryKxpLJq5m4GdXXY-xoftvrPV4Z10Jhm8twWbBz8icHRtvcasvzrpSI/exec',
} as const;

export const VISUAL_STYLE_IMAGES: Record<StyleOption['id'], string> = {
  minimalista: '/images/formulario/style-minimalista.webp?v=2',
  elegante: '/images/formulario/style-elegante.webp?v=2',
  moderno: '/images/formulario/style-moderno.webp?v=2',
  corporativo: '/images/formulario/style-corporativo.webp?v=2',
  creativo: '/images/formulario/style-creativo.webp?v=2',
};

export const MONTHS: Record<FormLanguage, { value: string; label: string; days: number }[]> = {
  es: [
    { value: '01', label: 'Enero', days: 31 },
    { value: '02', label: 'Febrero', days: 29 },
    { value: '03', label: 'Marzo', days: 31 },
    { value: '04', label: 'Abril', days: 30 },
    { value: '05', label: 'Mayo', days: 31 },
    { value: '06', label: 'Junio', days: 30 },
    { value: '07', label: 'Julio', days: 31 },
    { value: '08', label: 'Agosto', days: 31 },
    { value: '09', label: 'Septiembre', days: 30 },
    { value: '10', label: 'Octubre', days: 31 },
    { value: '11', label: 'Noviembre', days: 30 },
    { value: '12', label: 'Diciembre', days: 31 },
  ],
  en: [
    { value: '01', label: 'January', days: 31 },
    { value: '02', label: 'February', days: 29 },
    { value: '03', label: 'March', days: 31 },
    { value: '04', label: 'April', days: 30 },
    { value: '05', label: 'May', days: 31 },
    { value: '06', label: 'June', days: 30 },
    { value: '07', label: 'July', days: 31 },
    { value: '08', label: 'August', days: 31 },
    { value: '09', label: 'September', days: 30 },
    { value: '10', label: 'October', days: 31 },
    { value: '11', label: 'November', days: 30 },
    { value: '12', label: 'December', days: 31 },
  ],
};

export const formTranslations = {
  es: {
    badge: 'Briefing de Sitio Web',
    welcomeTitle: 'Queremos conocer tu proyecto',
    welcomeDesc:
      'En menos de 3 minutos comprenderemos qué necesitas para prepararte una propuesta 100% personalizada.',
    startBtn: 'Empezar',
    backBtn: 'Atrás',
    nextBtn: 'Siguiente',
    submitBtn: 'Enviar Respuestas',
    submittingBtn: 'Enviando...',
    finishBtn: 'Enviar otra respuesta',
    stepIndicator: 'Paso {current} de {total}',
    draftRestored: 'Retomamos tu progreso guardado automáticamente.',
    clearDraft: 'Empezar desde cero',

    // Validaciones
    valMin2Char: 'Debe tener al menos 2 caracteres',
    valDescMore: 'Describe un poco más a qué se dedica tu negocio',
    valSelectOpt: 'Selecciona una opción para continuar',
    valMin1Obj: 'Selecciona al menos un objetivo',
    valMin1Sec: 'Selecciona al menos una sección',
    valMin1Medio: 'Selecciona al menos un medio de contacto',
    valNameReq: 'Tu nombre es requerido (mínimo 3 caracteres)',
    valEmailReq: 'Ingresa un correo electrónico válido',
    valPhoneReq: 'Ingresa un número de WhatsApp válido',
    valCityReq: 'Tu ciudad es requerida',
    valEmailForm: 'Ingresa un correo válido donde recibirás formularios',
    valWhatsappBiz: 'Ingresa el número de WhatsApp del negocio',
    valBirthdayIncomplete: 'Selecciona tanto el mes como el día de cumpleaños',

    // Paso 2: Nombre Empresa
    p2_title: '¿Cómo se llama tu empresa o proyecto?',
    p2_placeholder: 'Ej: Sabores Mágicos, Consultora Rueda',

    // Paso 3: Actividad
    p3_title: '¿A qué se dedica tu empresa?',
    p3_desc: 'Cuéntanos brevemente qué vendes o qué servicio ofreces.',
    p3_placeholder: 'Ej: Venta de ropa deportiva para dama y caballero',
    p3_examplesTitle: 'Ejemplos de respuesta',
    p3_examples: ['Clínica dental', 'Abogado corporativo', 'Cafetería artesanal', 'Estudio de fotografía'],

    // Paso 4: Sitio Web Actual & Dominio (.com)
    p4_title: '¿Ya tienes un sitio web actualmente?',
    p4_yes: 'Sí',
    p4_no: 'No',
    p4_subLabel: '¿Cuál es tu dominio actual?',
    p4_subPlaceholder: 'www.tudominio.com',
    p4_domainStatusLabel: '¿Ya compraste tu dominio o necesitas que lo coticemos?',
    p4_domainOwned: 'Ya tengo dominio comprado',
    p4_domainNeedQuote: 'Necesito cotizar y registrar uno',
    p4_desiredDomainLabel: '¿Qué dominio .com te gustaría para tu página?',
    p4_desiredDomainHint:
      'Normalmente trabajamos dominios .com — verificaremos disponibilidad para cotizártelo.',
    p4_desiredDomainPlaceholder: 'Ej: tunegocio.com',

    // Paso 5: Tipo de Página
    p5_title: '¿Qué tipo de página web necesitas?',
    p5_options: [
      {
        id: 'informativa' as const,
        title: 'Página informativa',
        desc: 'Presenta tu negocio, servicios y datos de contacto de forma limpia.',
      },
      {
        id: 'landing' as const,
        title: 'Landing page',
        desc: 'Enfocada al 100% en vender un único producto o captar clientes.',
      },
      {
        id: 'corporativa' as const,
        title: 'Sitio corporativo',
        desc: 'Estructura más robusta, con blog, secciones dedicadas y servicios extensos.',
      },
      {
        id: 'no_seguro' as const,
        title: 'No estoy seguro',
        desc: 'Cuéntanos tu idea y te asesoramos para elegir la mejor opción.',
      },
    ],

    // Paso 6: Idioma predeterminado (siempre bilingüe)
    pLang_title: '¿Cuál será el idioma principal de tu web?',
    pLang_desc:
      'Todas nuestras páginas web se entregan bilingües (Inglés y Español). Elige en qué idioma abrirá por defecto para tus visitantes.',
    pLang_options: [
      {
        id: 'en_es' as const,
        title: 'Inglés principal + Español',
        desc: 'Abre primero en inglés con selector rápido a español.',
      },
      {
        id: 'es_en' as const,
        title: 'Español principal + Inglés',
        desc: 'Abre primero en español con selector rápido a inglés.',
      },
    ],

    // Paso 7: Objetivos
    p6_title: '¿Qué objetivo principal tiene tu página?',
    p6_desc: 'Puedes elegir varias opciones.',
    p6_options: [
      'Conseguir clientes',
      'Mostrar mis servicios',
      'Mostrar mi empresa',
      'Recibir contactos',
      'Otros objetivos',
    ],
    p6_otherOption: 'Otros objetivos',
    p6_otherLabel: 'Cuéntanos qué otro objetivo tienes en mente',
    p6_otherPlaceholder: 'Ej: Agendar consultas, vender cursos, posicionamiento local...',

    // Paso 8: Secciones
    p7_title: '¿Qué secciones te gustaría incluir?',
    p7_desc: 'Elige todas las que consideres.',
    p7_options: [
      'Inicio',
      'Nosotros',
      'Servicios',
      'Productos',
      'Galería',
      'Blog',
      'Preguntas frecuentes',
      'Contacto',
      'Ubicación',
      'Testimonios',
      'Portafolio',
      'Otra',
    ],
    p7_otherOption: 'Otra',
    p7_otherLabel: '¿Qué otra sección te gustaría agregar?',
    p7_otherPlaceholder: 'Ej: Cotizador, equipo médico, menú de precios...',

    // Paso 9: Funcionalidades extra & Correo corporativo
    pFeat_title: '¿Qué funcionalidades extra necesitas en tu web?',
    pFeat_desc: 'Selecciona todas las que apliquen (puedes continuar sin marcar ninguna si no necesitas extras).',
    pFeat_options: [
      'Botón flotante de WhatsApp',
      'Formularios de contacto / cotización',
      'Mapa y reseñas de Google',
      'Correo corporativo (info@tunegocio.com)',
      'Agendar citas / reservas',
      'Pagos en línea / tienda',
      'Menú digital / catálogo',
      'Otra funcionalidad',
    ],
    pFeat_otherOption: 'Otra funcionalidad',
    pFeat_otherLabel: 'Describe la funcionalidad adicional que necesitas',
    pFeat_otherPlaceholder: 'Ej: Calculadora de envíos, portal de clientes, integración CRM...',

    // Paso 10: Logo
    p8_title: '¿Ya tienes un logotipo para tu marca?',
    p8_yes: 'Sí, ya tengo',
    p8_no: 'No, necesito uno',
    p8_linkLabel: 'Enlace a tu logotipo (Drive, Dropbox, Canva — opcional)',
    p8_linkPlaceholder: 'https://drive.google.com/...',
    p8_linkHint: 'Opcional — si lo prefieres, podrás enviárnoslo por WhatsApp al finalizar.',

    // Paso 11: Fotografías
    p9_title: '¿Ya cuentas con fotografías del negocio?',
    p9_yes: 'Sí',
    p9_some: 'Algunas',
    p9_no: 'No',
    p9_linkLabel: 'Enlace a tus fotografías (Drive, Dropbox, iCloud — opcional)',
    p9_linkPlaceholder: 'https://drive.google.com/...',
    p9_linkHint: 'Opcional — también podrás compartirlas directo por WhatsApp al terminar.',

    // Paso 12: Textos
    p10_title: '¿Ya tienes redactados los textos?',
    p10_yes: 'Sí, listos',
    p10_no: 'No, los escribiré',
    p10_help: 'Necesito ayuda',
    p10_linkLabel: 'Enlace a tus textos o documento (Google Docs, Drive — opcional)',
    p10_linkPlaceholder: 'https://docs.google.com/...',
    p10_linkHint: 'Opcional — si los tienes en Word o notas, podrás enviarlos por WhatsApp al finalizar.',

    // Paso 13: Estilo Visual
    p11_title: '¿Qué estilo visual prefieres?',
    p11_desc: 'Elige el diseño web que mejor represente la personalidad de tu marca.',
    p11_options: [
      {
        id: 'minimalista' as const,
        title: 'Minimalista',
        desc: 'Simple, espaciado y enfocado al contenido.',
        image: VISUAL_STYLE_IMAGES.minimalista,
      },
      {
        id: 'elegante' as const,
        title: 'Elegante',
        desc: 'Colores sofisticados y tipografías clásicas.',
        image: VISUAL_STYLE_IMAGES.elegante,
      },
      {
        id: 'moderno' as const,
        title: 'Moderno',
        desc: 'Degradados sutiles, formas suaves y estilo actual.',
        image: VISUAL_STYLE_IMAGES.moderno,
      },
      {
        id: 'corporativo' as const,
        title: 'Corporativo',
        desc: 'Limpio, formal, estructurado e institucional.',
        image: VISUAL_STYLE_IMAGES.corporativo,
      },
      {
        id: 'creativo' as const,
        title: 'Creativo',
        desc: 'Colores expresivos, dinámico y memorable.',
        image: VISUAL_STYLE_IMAGES.creativo,
      },
    ],

    // Paso 14: Colores
    p12_title: '¿Qué colores identifican tu marca?',
    p12_placeholder: 'Ej: Azul marino y blanco, Tonos tierra, etc.',

    // Paso 15: Referencias
    p13_title: '¿Hay páginas web que te gusten?',
    p13_desc: 'Pega enlaces de páginas web que te inspiren en estructura o diseño (opcional).',
    p13_placeholder: 'Ej: https://stripe.com, https://apple.com',

    // Paso 16: Medios de Contacto
    p14_title: '¿Qué datos de contacto deben aparecer en tu web?',
    p14_desc: 'Elige todos los que apliquen.',
    p14_options: ['WhatsApp', 'Teléfono fijo', 'Correo', 'Instagram', 'Facebook', 'TikTok', 'Ubicación física'],

    // Paso 17: Datos del negocio
    p17_title: 'Datos de tu negocio para la web',
    p17_desc: 'Esta información aparecerá en tu página web para que tus clientes te contacten.',
    p17_email: 'Email para formularios de la web *',
    p17_emailPlaceholder: 'contacto@tunegocio.com',
    p17_whatsapp: 'WhatsApp del negocio *',
    p17_phone: 'Teléfono del negocio',
    p17_phonePlaceholder: '512 111-11-11',
    p17_addressSection: 'Dirección física del negocio',
    p17_addressLine1: 'Dirección (Línea 1)',
    p17_addressLine1Placeholder: 'Calle y número (Ej: 123 Main St)',
    p17_addressLine2: 'Dirección (Línea 2)',
    p17_addressLine2Placeholder: 'Suite, local, ciudad y estado (Ej: Suite 200, Austin, TX)',
    p17_zip: 'Código postal',
    p17_zipPlaceholder: 'Ej: 78701',
    p17_socialsTitle: 'Redes sociales (pega el enlace o tu usuario)',
    p17_igPlaceholder: '@tunegocio',
    p17_fbPlaceholder: 'Enlace o nombre de la página',
    p17_ttPlaceholder: '@tunegocio',
    p17_otherLabel: 'Otra red social / web',
    p17_otherPlaceholder: 'YouTube, LinkedIn, etc.',

    // Paso 18: Datos personales de contacto
    p18_title: 'Último paso, tus datos de contacto',
    p18_desc: 'Para hacerte llegar la propuesta, resolver dudas y mantenernos en contacto contigo.',
    p18_name: 'Tu Nombre *',
    p18_namePlaceholder: 'Ej: María González',
    p18_email: 'Correo Electrónico *',
    p18_emailPlaceholder: 'nombre@correo.com',
    p18_whatsapp: 'WhatsApp *',
    p18_whatsappPlaceholder: '512 111-11-11',
    p18_city: 'Ciudad y Estado *',
    p18_cityPlaceholder: 'Ej: Austin, TX',
    p18_homeAddressSection: 'Dirección de casa (Opcional)',
    p18_homeAddressHint:
      'Opcional — la usamos únicamente para facturación y correspondencia interna.',
    p18_homeLine1: 'Dirección de casa (Línea 1)',
    p18_homeLine1Placeholder: 'Calle y número (Ej: 456 Oak Ave)',
    p18_homeLine2: 'Dirección de casa (Línea 2)',
    p18_homeLine2Placeholder: 'Apto, unidad o referencia (Ej: Apt 2B)',
    p18_homeZip: 'Código postal',
    p18_homeZipPlaceholder: 'Ej: 78701',
    p18_birthdayTitle: 'Fecha de cumpleaños (solo mes y día — opcional)',
    p18_birthdayHint: 'Para enviarte una felicitación especial en tu día de cumpleaños.',
    p18_birthdayMonth: 'Mes',
    p18_birthdayDay: 'Día',
    p18_selectMonth: 'Selecciona mes',
    p18_selectDay: 'Día',

    // Paso 19: Éxito
    p19_title: '¡Excelente! Ya tenemos una idea clara',
    p19_desc:
      'Hemos recibido tu información para {project}. En las próximas horas te enviaremos una propuesta estructurada a tu correo.',
    p19_materialsCardTitle: '¿Quieres enviarnos tu material ahora mismo?',
    p19_materialsCardDesc:
      'Nos indicaste que ya cuentas con {items}. Puedes compartirlo de inmediato por WhatsApp para agilizar tu proyecto.',
    p19_whatsappBtn: 'Enviar material por WhatsApp',
    p19_whatsappGreeting:
      'Hola Rueda la Rola Media, acabo de completar el formulario web para {project}. Aquí les comparto mi material ({items}).',
    p19_itemLogo: 'logotipo',
    p19_itemPhotos: 'fotografías',
    p19_itemTexts: 'textos',

    footerRights: 'Todos los derechos reservados.',
    errSubmit: 'Hubo un error al enviar el formulario. Por favor inténtalo de nuevo.',
  },
  en: {
    badge: 'Website Project Brief',
    welcomeTitle: 'We want to get to know your project',
    welcomeDesc:
      'In less than 3 minutes, we will understand your needs and prepare a 100% customized proposal.',
    startBtn: 'Get Started',
    backBtn: 'Back',
    nextBtn: 'Next',
    submitBtn: 'Submit Answers',
    submittingBtn: 'Sending...',
    finishBtn: 'Submit another response',
    stepIndicator: 'Step {current} of {total}',
    draftRestored: 'Your saved progress was automatically restored.',
    clearDraft: 'Start over',

    // Validations
    valMin2Char: 'Must be at least 2 characters',
    valDescMore: 'Please describe a bit more what your business does',
    valSelectOpt: 'Please select an option to continue',
    valMin1Obj: 'Please select at least one goal',
    valMin1Sec: 'Please select at least one section',
    valMin1Medio: 'Please select at least one contact method',
    valNameReq: 'Your name is required (at least 3 characters)',
    valEmailReq: 'Please enter a valid email address',
    valPhoneReq: 'Please enter a valid WhatsApp number',
    valCityReq: 'Your city is required',
    valEmailForm: 'Please enter a valid email to receive website inquiries',
    valWhatsappBiz: 'Please enter the business WhatsApp number',
    valBirthdayIncomplete: 'Please select both month and day for your birthday',

    // Step 2: Company Name
    p2_title: 'What is the name of your company or project?',
    p2_placeholder: 'E.g., Magic Flavors, Rueda Consulting',

    // Step 3: Business Activity
    p3_title: 'What does your company do?',
    p3_desc: 'Briefly tell us what you sell or what service you offer.',
    p3_placeholder: 'E.g., Selling sports apparel for men and women',
    p3_examplesTitle: 'Examples',
    p3_examples: ['Dental clinic', 'Corporate lawyer', 'Artisanal coffee shop', 'Photography studio'],

    // Step 4: Current Website & Domain (.com)
    p4_title: 'Do you currently have a website?',
    p4_yes: 'Yes',
    p4_no: 'No',
    p4_subLabel: 'What is your current domain?',
    p4_subPlaceholder: 'www.yourdomain.com',
    p4_domainStatusLabel: 'Do you already own your domain or need us to quote it?',
    p4_domainOwned: 'I already own a domain',
    p4_domainNeedQuote: 'I need a quote & registration',
    p4_desiredDomainLabel: 'What .com domain would you like for your website?',
    p4_desiredDomainHint:
      'We primarily register .com domains — we will check availability and include it in your quote.',
    p4_desiredDomainPlaceholder: 'E.g., yourbusiness.com',

    // Step 5: Website Type
    p5_title: 'What type of website do you need?',
    p5_options: [
      {
        id: 'informativa' as const,
        title: 'Informational website',
        desc: 'Clean presentation of your business, services, and contact info.',
      },
      {
        id: 'landing' as const,
        title: 'Landing page',
        desc: '100% focused on selling a single product or capturing leads.',
      },
      {
        id: 'corporativa' as const,
        title: 'Corporate site',
        desc: 'More robust structure with a blog, dedicated pages, and extensive services.',
      },
      {
        id: 'no_seguro' as const,
        title: 'Not sure yet',
        desc: 'Tell us your idea and we will advise you on the best option.',
      },
    ],

    // Step 6: Default Website Language (always bilingual)
    pLang_title: 'What should be your website’s default language?',
    pLang_desc:
      'All our websites are delivered fully bilingual (English & Spanish). Choose which language visitors see first.',
    pLang_options: [
      {
        id: 'en_es' as const,
        title: 'English primary + Spanish',
        desc: 'Opens in English by default with a quick switch to Spanish.',
      },
      {
        id: 'es_en' as const,
        title: 'Spanish primary + English',
        desc: 'Opens in Spanish by default with a quick switch to English.',
      },
    ],

    // Step 7: Goals
    p6_title: 'What is the main goal of your website?',
    p6_desc: 'You can choose multiple options.',
    p6_options: ['Get customers', 'Showcase my services', 'Showcase my company', 'Receive contacts', 'Other goals'],
    p6_otherOption: 'Other goals',
    p6_otherLabel: 'Tell us what other goal you have in mind',
    p6_otherPlaceholder: 'E.g., Book consultations, sell courses, local visibility...',

    // Step 8: Sections
    p7_title: 'Which sections would you like to include?',
    p7_desc: 'Select all that apply.',
    p7_options: [
      'Home',
      'About Us',
      'Services',
      'Products',
      'Gallery',
      'Blog',
      'FAQs',
      'Contact',
      'Location',
      'Testimonials',
      'Portfolio',
      'Other',
    ],
    p7_otherOption: 'Other',
    p7_otherLabel: 'What other section would you like to include?',
    p7_otherPlaceholder: 'E.g., Quote calculator, team directory, pricing menu...',

    // Step 9: Extra Features & Corporate Email
    pFeat_title: 'Which extra features do you need on your website?',
    pFeat_desc: 'Select all that apply (you can skip this step if you do not need extras).',
    pFeat_options: [
      'Floating WhatsApp button',
      'Contact / quote forms',
      'Google Map & reviews',
      'Corporate email (info@yourbusiness.com)',
      'Appointment booking / reservations',
      'Online payments / store',
      'Digital menu / catalog',
      'Other feature',
    ],
    pFeat_otherOption: 'Other feature',
    pFeat_otherLabel: 'Describe the extra feature you need',
    pFeat_otherPlaceholder: 'E.g., Shipping calculator, client portal, CRM integration...',

    // Step 10: Logo
    p8_title: 'Do you already have a logo for your brand?',
    p8_yes: 'Yes, I do',
    p8_no: 'No, I need one',
    p8_linkLabel: 'Link to your logo (Drive, Dropbox, Canva — optional)',
    p8_linkPlaceholder: 'https://drive.google.com/...',
    p8_linkHint: 'Optional — you can also send it via WhatsApp right after submitting.',

    // Step 11: Photos
    p9_title: 'Do you already have photos of the business?',
    p9_yes: 'Yes',
    p9_some: 'Some',
    p9_no: 'No',
    p9_linkLabel: 'Link to your photos (Drive, Dropbox, iCloud — optional)',
    p9_linkPlaceholder: 'https://drive.google.com/...',
    p9_linkHint: 'Optional — you can also share them directly via WhatsApp at the end.',

    // Step 12: Copy / Texts
    p10_title: 'Do you already have the written copy/texts?',
    p10_yes: 'Yes, ready',
    p10_no: 'No, I will write them',
    p10_help: 'I need help',
    p10_linkLabel: 'Link to your document or texts (Google Docs, Drive — optional)',
    p10_linkPlaceholder: 'https://docs.google.com/...',
    p10_linkHint: 'Optional — if you have them in Word or notes, you can send them via WhatsApp at the end.',

    // Step 13: Visual Style
    p11_title: 'What visual style do you prefer?',
    p11_desc: 'Choose the website design that best matches your brand personality.',
    p11_options: [
      {
        id: 'minimalista' as const,
        title: 'Minimalist',
        desc: 'Simple, spacious, and focused on content.',
        image: VISUAL_STYLE_IMAGES.minimalista,
      },
      {
        id: 'elegante' as const,
        title: 'Elegant',
        desc: 'Sophisticated tones and classic typography.',
        image: VISUAL_STYLE_IMAGES.elegante,
      },
      {
        id: 'moderno' as const,
        title: 'Modern',
        desc: 'Soft accents, clean shapes, contemporary feel.',
        image: VISUAL_STYLE_IMAGES.moderno,
      },
      {
        id: 'corporativo' as const,
        title: 'Corporate',
        desc: 'Clean, formal, structured, and institutional.',
        image: VISUAL_STYLE_IMAGES.corporativo,
      },
      {
        id: 'creativo' as const,
        title: 'Creative',
        desc: 'Expressive color accents, dynamic and memorable.',
        image: VISUAL_STYLE_IMAGES.creativo,
      },
    ],

    // Step 14: Colors
    p12_title: 'What colors identify your brand?',
    p12_placeholder: 'E.g., Navy blue and white, Earth tones, etc.',

    // Step 15: References
    p13_title: 'Are there any websites that you like?',
    p13_desc: 'Paste links to websites that inspire you in structure or design (optional).',
    p13_placeholder: 'E.g., https://stripe.com, https://apple.com',

    // Step 16: Contact Methods
    p14_title: 'What contact details should appear on your website?',
    p14_desc: 'Select all that apply.',
    p14_options: ['WhatsApp', 'Landline', 'Email', 'Instagram', 'Facebook', 'TikTok', 'Physical Location'],

    // Step 17: Business Info
    p17_title: 'Your Business Info for the Web',
    p17_desc: 'This information will appear on your website so customers can reach you.',
    p17_email: 'Website form receiver email *',
    p17_emailPlaceholder: 'contact@yourbusiness.com',
    p17_whatsapp: 'Business WhatsApp *',
    p17_phone: 'Business Phone',
    p17_phonePlaceholder: '512 111-11-11',
    p17_addressSection: 'Business physical address',
    p17_addressLine1: 'Address (Line 1)',
    p17_addressLine1Placeholder: 'Street address (E.g., 123 Main St)',
    p17_addressLine2: 'Address (Line 2)',
    p17_addressLine2Placeholder: 'Suite, unit, city & state (E.g., Suite 200, Austin, TX)',
    p17_zip: 'ZIP Code',
    p17_zipPlaceholder: 'E.g., 78701',
    p17_socialsTitle: 'Social media links (paste link or handle)',
    p17_igPlaceholder: '@yourbusiness',
    p17_fbPlaceholder: 'Link or page name',
    p17_ttPlaceholder: '@yourbusiness',
    p17_otherLabel: 'Other network / web',
    p17_otherPlaceholder: 'YouTube, LinkedIn, etc.',

    // Step 18: Personal Contact Details
    p18_title: 'Last step, your contact details',
    p18_desc: 'So we can send you the proposal, answer questions, and stay in touch.',
    p18_name: 'Your Name *',
    p18_namePlaceholder: 'E.g., Maria Gonzalez',
    p18_email: 'Email Address *',
    p18_emailPlaceholder: 'name@email.com',
    p18_whatsapp: 'WhatsApp *',
    p18_whatsappPlaceholder: '512 111-11-11',
    p18_city: 'City & State *',
    p18_cityPlaceholder: 'E.g., Austin, TX',
    p18_homeAddressSection: 'Home address (Optional)',
    p18_homeAddressHint: 'Optional — used strictly for invoicing and internal correspondence.',
    p18_homeLine1: 'Home Address (Line 1)',
    p18_homeLine1Placeholder: 'Street address (E.g., 456 Oak Ave)',
    p18_homeLine2: 'Home Address (Line 2)',
    p18_homeLine2Placeholder: 'Apt, unit, or reference (E.g., Apt 2B)',
    p18_homeZip: 'ZIP Code',
    p18_homeZipPlaceholder: 'E.g., 78701',
    p18_birthdayTitle: 'Birthday (month and day only — optional)',
    p18_birthdayHint: 'So we can send you birthday wishes on your special day.',
    p18_birthdayMonth: 'Month',
    p18_birthdayDay: 'Day',
    p18_selectMonth: 'Select month',
    p18_selectDay: 'Day',

    // Step 19: Success
    p19_title: 'Excellent! We have a clear idea now',
    p19_desc:
      'We have received your details for {project}. In the next few hours we will send a structured proposal to your email.',
    p19_materialsCardTitle: 'Want to send your brand files right now?',
    p19_materialsCardDesc:
      'You mentioned you already have your {items}. You can send them right away via WhatsApp to speed up your project.',
    p19_whatsappBtn: 'Send files via WhatsApp',
    p19_whatsappGreeting:
      'Hi Rueda la Rola Media, I just completed the website form for {project}. Here are my brand files ({items}).',
    p19_itemLogo: 'logo',
    p19_itemPhotos: 'photos',
    p19_itemTexts: 'written texts',

    footerRights: 'All rights reserved.',
    errSubmit: 'There was an error submitting the form. Please try again.',
  },
} as const;
