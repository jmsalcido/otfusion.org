export type Locale = 'en' | 'es'

interface Metric {
  value: string
  label: string
}

interface ExpertiseItem {
  title: string
  body: string
  highlights: string[]
}

interface VentureItem {
  name: string
  role: string
  summary: string
  tags: string[]
  imageUrl?: string
  link?: {
    label: string
    url: string
  }
}

interface TimelineEntry {
  period: string
  role: string
  org: string
  detail: string
}

export interface Translation {
  nav: {
    home: string
    expertise: string
    ventures: string
    timeline: string
    indieHack: string
    contact: string
  }
  hero: {
    eyebrow: string
    title: string
    subtitle: string
    highlight: string
    primaryCta: string
    secondaryCta: string
    metrics: Metric[]
  }
  expertise: {
    label: string
    title: string
    description: string
    items: ExpertiseItem[]
  }
  ventures: {
    label: string
    title: string
    description: string
    items: VentureItem[]
  }
  timeline: {
    label: string
    title: string
    description: string
    entries: TimelineEntry[]
  }
  newsletter: {
    label: string
    title: string
    description: string
    placeholder: string
    button: string
    note: string
    success: string
  }
  newsletterLanding: {
    backLink: string
    eyebrow: string
    title: string
    subtitle: string
    highlights: string[]
    quote: string
    quoteAuthor: string
    formTitle: string
    formDescription: string
  }
  pensarClaroLanding: {
    eyebrow: string
    title: string
    subtitle: string
    highlights: string[]
    subtleLine: string
    ctaEyebrow: string
    formTitle: string
    formDescription: string
    formPlaceholder: string
    formButton: string
    formFootnote: string
  }
  indieHack: {
    label: string
    title: string
    description: string
    summaryLabel: string
    activeProjects: string
    inactiveProjects: string
    projectGroupLabel: string
    loading: string
    error: string
    empty: string
    emptyGroup: string
    descriptionFallback: string
    dateUnavailable: string
    active: string
    inactive: string
    created: string
    mmr: string
    oneTime: string
    visitProject: string
    summary: {
      projects: string
      mmr: string
      oneTime: string
    }
  }
  contact: {
    label: string
    title: string
    description: string
    form: {
      name: string
      email: string
      message: string
      purposeLabel: string
      purposeOptions: string[]
      submit: string
      success: string
    }
  }
  footer: {
    message: string
    privacy: string
  }
  privacyPolicy: {
    label: string
    title: string
    lastUpdated: string
    intro: string
    sections: {
      title: string
      body: string[]
    }[]
    contactTitle: string
    contactBody: string
  }
  notFound: {
    label: string
    title: string
    description: string
    ctaHome: string
    ctaNewsletter: string
  }
}

export const translations: Record<Locale, Translation> = {
  en: {
    nav: {
      home: 'Home',
      expertise: 'Expertise',
      ventures: 'Ventures',
      timeline: 'Timeline',
      indieHack: 'Indie Hack',
      contact: 'Contact'
    },
    hero: {
      eyebrow: 'Software Engineering & Entrepreneurship',
      title: 'Technology for Ambitious Teams',
      subtitle:
        'I help founders, executives, and operators align product strategy, engineering systems, and human rituals so companies grow deliberately—not chaotically.',
      highlight: 'Based in Hermosillo, MX, collaborating globally.',
      primaryCta: 'Start a conversation',
      secondaryCta: 'Join the newsletter',
      metrics: [
        { value: '10+', label: 'years collaborating with teams' },
        { value: '4', label: 'ventures co-created' },
        { value: '$50M+', label: 'combined product impact' }
      ]
    },
    expertise: {
      label: 'Expertise',
      title: 'How I create momentum',
      description:
        'Hands-on leadership for engineering orgs, pragmatic venture advisory, and coaching for builders who value intentional progress.',
      items: [
        {
          title: 'Fractional Engineering Leadership',
          body:
            'Embed leadership to align architecture, hiring, delivery, and operating cadence across your org.',
          highlights: [
            'Org design & engineering rituals',
            'Architecture and systems audits',
            'Executive partnership & reporting'
          ]
        },
        {
          title: 'Startup & Venture Advisory',
          body:
            'Support founders through product strategy, GTM validation, hiring first teams, and securing sustainable growth.',
          highlights: [
            'Pre/post-seed technical diligence',
            'Hiring and leadership frameworks',
            'Board-level storytelling'
          ]
        },
        {
          title: 'Builder Coaching',
          body:
            '1:1 and small-cohort coaching for engineers and operators navigating new leadership challenges.',
          highlights: [
            'Mentorship sessions rooted in stoic principles',
            'Career architecture & narrative practice',
            'Accountability systems that feel humane'
          ]
        }
      ]
    },
    ventures: {
      label: 'Ventures',
      title: 'Entrepreneurial proof of work',
      description:
        'A sampling of ventures and collaborations that keep me close to the craft of building products, businesses, and communities.',
      items: [
        {
          name: 'Culto al Perro Café',
          role: 'Co-founder & roaster',
          summary:
            'Neighborhood coffee project blending hospitality, craft roasting, and local culture to create a welcoming social space.',
          tags: ['hospitality', 'operations', 'brand'],
          imageUrl: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=900&q=80&sat=-100',
          link: {
            label: 'perro.cafe',
            url: 'https://perro.cafe'
          }
        },
        {
          name: 'Taller Lobo y Osa',
          role: 'Partner engineer',
          summary:
            'Boutique software studio helping regional and international companies ship foundational products with modern tooling.',
          tags: ['software', 'leadership', 'delivery'],
          imageUrl: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=900&q=80&sat=-100',
          link: {
            label: 'loboyosa.com',
            url: 'https://loboyosa.com'
          }
        },
        {
          name: 'Juegathon',
          role: 'Founder',
          summary:
            'Annual charity stream rallying the gaming community in Hermosillo to fund local initiatives.',
          tags: ['community', 'nonprofit', 'production'],
          imageUrl: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=900&q=80&sat=-100',
          link: {
            label: 'juegathon.com',
            url: 'https://juegathon.com'
          }
        },
        {
          name: 'Urban Glow',
          role: 'Manager',
          summary:
            'Experimental AI-driven music project exploring the future of creative direction and audio production.',
          tags: ['music', 'AI', 'strategy'],
          imageUrl: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=900&q=80&sat=-100',
          link: {
            label: 'Spotify',
            url: 'https://open.spotify.com/artist/0iudDTKgNaU5SU9VF6P9oz?si=KOiQm57hSJyS5EzXSx4-0g'
          }
        }
      ]
    },
    timeline: {
      label: 'Trajectory',
      title: 'A timeline of impact',
      description:
        'Blending entrepreneurship, engineering leadership, and community building to keep perspective balanced.',
      entries: [
        {
          period: 'Present',
          role: 'CEO & Business Partner',
          org: 'Culto al Perro Café and Taller Lobo y Osa',
          detail:
            'Supporting scaling teams with org design, architecture reviews, and coaching grounded in stoic principles.'
        },
        {
          period: '2022 — 2025',
          role: 'Senior Software Engineer and Founding Engineer',
          org: 'Probably Genetic',
          detail:
            'Started as a Founding Engineer and grew into a Senior Software Engineer for a YC-Combinator-backed startup with the goal to find 2000+ patients with a rare genetic disorder and help them get a diagnosis.'
        },
        {
          period: '2020 — 2022',
          role: 'Founder & Barista',
          org: 'Culto al Perro Café',
          detail:
            'Started a neighborhood coffee project blending hospitality, craft roasting, and local culture to create a welcoming social space.'
        },
        {
          period: 'Earlier',
          role: 'Software Engineer',
          org: 'Various ventures',
          detail:
            'Worked as an engineer in various ventures, helping them ship products and grow their businesses.'
        }
      ]
    },
    newsletter: {
      label: 'Newsletter',
      title: 'Carta Stoica',
      description:
        'Short essays on leadership, experiments from the field, and curated reading notes. Sent only when there is substance.',
      placeholder: 'you@email.com',
      button: 'Get letters',
      note: 'No spam. Just thoughtful signal.',
      success: 'Thank you. The next letter will find you soon.'
    },
    newsletterLanding: {
      backLink: 'Back to site',
      eyebrow: 'Carta Stoica',
      title: 'A quiet note on leadership, systems, and patience.',
      subtitle:
        'Brief essays in Spanish. Delivered only when there is something worth keeping.',
      highlights: [
        'Stoic framing for modern work',
        'Experiments from product and operations',
        'Short, practical prompts to think better'
      ],
      quote: 'We suffer more in imagination than in reality.',
      quoteAuthor: 'Seneca',
      formTitle: 'Join the newsletter',
      formDescription: 'One email at a time. You can unsubscribe whenever you want.'
    },
    pensarClaroLanding: {
      eyebrow: 'Pensar claro',
      title: 'Think clearly when the business weighs heavy',
      subtitle:
        'Short ideas about money, energy, and real decisions. For founders who already run payroll or are close to it.',
      highlights: [
        'Decide with a cool head (even when you are tired)',
        'Avoid expensive mistakes that repeat',
        'Bring order to the chaos without burning out'
      ],
      subtleLine: 'Nothing motivational. No hype.',
      ctaEyebrow: 'Newsletter',
      formTitle: 'Join the list',
      formDescription: 'One email at a time. You can leave whenever you want.',
      formPlaceholder: 'you@email.com',
      formButton: 'Receive letters',
      formFootnote: 'No spam. Only useful signal.'
    },
    indieHack: {
      label: 'Indie Hack',
      title: 'Project counter',
      description:
        'A live snapshot of the projects I am building, maintaining, and retiring as I keep experimenting in public.',
      summaryLabel: 'Counter',
      activeProjects: 'Active Projects',
      inactiveProjects: 'Inactive Projects',
      projectGroupLabel: 'Projects',
      loading: 'Loading project data...',
      error: 'Project data is unavailable right now. Please try again shortly.',
      empty: 'No projects are available yet.',
      emptyGroup: 'No projects in this group.',
      descriptionFallback: 'No description available.',
      dateUnavailable: 'Date unavailable',
      active: 'Active',
      inactive: 'Inactive',
      created: 'Created',
      mmr: 'MMR',
      oneTime: 'One-time',
      visitProject: 'Visit project',
      summary: {
        projects: 'projects',
        mmr: 'MMR',
        oneTime: 'One-time'
      }
    },
    contact: {
      label: 'Contact',
      title: 'Start a conversation',
      description:
        'Share a little context and I will reach out within two business days. English or Spanish is welcome.',
      form: {
        name: 'Full name',
        email: 'Email address',
        message: 'How can I help?',
        purposeLabel: 'Focus',
        purposeOptions: [
          'Advisory or coaching',
          'Fractional leadership',
          'New venture collaboration',
          'Speaking / media',
          'Other'
        ],
        submit: 'Send message',
        success: 'Message received. I will respond shortly.'
      }
    },
    footer: {
      message: 'Technology built with intention.',
      privacy: 'Privacy Policy'
    },
    privacyPolicy: {
      label: 'Privacy Policy',
      title: 'Privacy Policy',
      lastUpdated: 'Last updated: December 11, 2026',
      intro:
        'This policy explains how OTFusion collects, uses, and protects information when you visit this website, subscribe to the newsletter, contact José M. Salcido, or use the ReefKeeper app.',
      sections: [
        {
          title: 'Information collected',
          body: [
            'When you use the contact form, the site may collect your name, email address, focus area, and message so your request can be answered.',
            'When you subscribe to the newsletter, the site may collect your email address and send it to the configured newsletter provider.',
            'The site may collect basic analytics information such as page views, device/browser details, referrer, and general location data through privacy-conscious analytics tooling.'
          ]
        },
        {
          title: 'How information is used',
          body: [
            'Information is used to respond to messages, deliver requested newsletter emails, understand site performance, and improve the content and experience of the website.',
            'Your information is not sold. It is only shared with service providers needed to operate this site, such as newsletter, analytics, hosting, and contact workflow tools.'
          ]
        },
        {
          title: 'Cookies and analytics',
          body: [
            'This website may use cookies or similar technologies for analytics and basic functionality. You can control cookies through your browser settings.',
            'Analytics are used to understand aggregate visitor behavior and are not intended to identify you personally.'
          ]
        },
        {
          title: 'Data retention',
          body: [
            'Contact form messages and newsletter subscription records are kept only as long as reasonably needed for communication, operations, legal compliance, or legitimate business purposes.',
            'You may request that your information be updated or deleted, subject to legal or operational requirements.'
          ]
        },
        {
          title: 'Your choices',
          body: [
            'You can unsubscribe from newsletter emails using the unsubscribe link in any message.',
            'You can request access, correction, or deletion of personal information by using the contact form on this site.'
          ]
        },
        {
          title: 'ReefKeeper app',
          body: [
            'ReefKeeper is offline-first. Your tanks, readings, tasks, notes, and photos are stored on your device and are not uploaded to our servers.',
            'The app sends anonymous usage analytics through TelemetryDeck, such as which features are used. These analytics never include tank names, task titles, notes, photos, exact readings, or other text you type.',
            'Purchases are processed by Apple. RevenueCat is used to confirm your ReefKeeper Pro status and assigns an anonymous app user ID.',
            'If you are a Pro member and send a feature request, the app sends your request title, description, and category, your email address if you choose to add it, and technical details (app version, iOS version, device model, language and region, Pro plan type, and your RevenueCat app user ID). Requests are received by our own server and stored in a private Google Sheet. They are used only to plan new features and, if you added an email, to reply to you.',
            'To delete a feature request you sent, contact us using the form on this site.'
          ]
        },
        {
          title: 'Changes to this policy',
          body: [
            'This policy may be updated from time to time. The updated version will be posted on this page with a new last updated date.'
          ]
        }
      ],
      contactTitle: 'Contact',
      contactBody:
        'For privacy questions or requests, use the contact form at otfusion.org/contact.'
    },
    notFound: {
      label: 'Off the map',
      title: 'This page is lost in thought.',
      description:
        'Let’s get you back to steady ground. Return home or join Carta Stoica to keep up with new essays and experiments.',
      ctaHome: 'Return home',
      ctaNewsletter: 'Go to Carta Stoica'
    }
  },
  es: {
    nav: {
      home: 'Inicio',
      expertise: 'Experiencia',
      ventures: 'Proyectos',
      timeline: 'Trayectoria',
      indieHack: 'Indie Hack',
      contact: 'Contacto'
    },
    hero: {
      eyebrow: 'Ingeniería de Software y Emprendimiento',
      title: 'Tecnología para Equipos Ambiciosos',
      subtitle:
        'Ayudo a fundadores, ejecutivos y operadores a alinear estrategia de producto, sistemas de ingeniería y rituales humanos para que las empresas crezcan deliberadamente—no caóticamente.',
      highlight: 'Con base en Hermosillo, MX, colaborando globalmente.',
      primaryCta: 'Iniciar una conversación',
      secondaryCta: 'Unirse al newsletter',
      metrics: [
        { value: '10+', label: 'años colaborando con equipos' },
        { value: '4', label: 'proyectos co-creados' },
        { value: '$50M+', label: 'impacto combinado en productos' }
      ]
    },
    expertise: {
      label: 'Experiencia',
      title: 'Cómo creo impulso',
      description:
        'Liderazgo práctico para organizaciones de ingeniería, asesoría pragmática para ventures y coaching para constructores que valoran el progreso intencional.',
      items: [
        {
          title: 'Liderazgo Fraccional de Ingeniería',
          body:
            'Inserción de liderazgo para alinear arquitectura, contratación, entrega y cadencia operativa en toda tu organización.',
          highlights: [
            'Diseño organizacional y rituales de ingeniería',
            'Auditorías de arquitectura y sistemas',
            'Asociación ejecutiva y reportes'
          ]
        },
        {
          title: 'Asesoría para Startups y Ventures',
          body:
            'Apoyo a fundadores en estrategia de producto, validación de GTM, contratación de primeros equipos y crecimiento sostenible.',
          highlights: [
            'Diligencia técnica pre/post-seed',
            'Marcos de contratación y liderazgo',
            'Narrativas a nivel de consejo'
          ]
        },
        {
          title: 'Coaching para Constructores',
          body:
            'Coaching 1:1 y en pequeñas cohortes para ingenieros y operadores que navegan nuevos desafíos de liderazgo.',
          highlights: [
            'Sesiones de mentoría basadas en principios estoicos',
            'Arquitectura de carrera y práctica narrativa',
            'Sistemas de responsabilidad que se sienten humanos'
          ]
        }
      ]
    },
    ventures: {
      label: 'Proyectos',
      title: 'Prueba de trabajo emprendedora',
      description:
        'Una muestra de proyectos y colaboraciones que me mantienen cerca del oficio de construir productos, negocios y comunidades.',
      items: [
        {
          name: 'Culto al Perro Café',
          role: 'Co-fundador y tostador',
          summary:
            'Proyecto cafetero de barrio que combina hospitalidad, tostado artesanal y cultura local para crear un espacio social acogedor.',
          tags: ['hospitalidad', 'operaciones', 'marca'],
          imageUrl: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=900&q=80&sat=-100',
          link: {
            label: 'perro.cafe',
            url: 'https://perro.cafe'
          }
        },
        {
          name: 'Taller Lobo y Osa',
          role: 'Ingeniero socio',
          summary:
            'Estudio boutique de software que ayuda a empresas regionales e internacionales a lanzar productos fundacionales con herramientas modernas.',
          tags: ['software', 'liderazgo', 'entrega'],
          imageUrl: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=900&q=80&sat=-100',
          link: {
            label: 'loboyosa.com',
            url: 'https://loboyosa.com'
          }
        },
        {
          name: 'Juegathon',
          role: 'Fundador',
          summary:
            'Evento anual de caridad que convoca a la comunidad gamer de Hermosillo para financiar iniciativas locales.',
          tags: ['comunidad', 'sin fines de lucro', 'producción'],
          imageUrl: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=900&q=80&sat=-100',
          link: {
            label: 'juegathon.com',
            url: 'https://juegathon.com'
          }
        },
        {
          name: 'Urban Glow',
          role: 'Manager',
          summary:
            'Proyecto experimental de música impulsado por IA que explora el futuro de la dirección creativa y la producción de audio.',
          tags: ['música', 'IA', 'estrategia'],
          imageUrl: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=900&q=80&sat=-100',
          link: {
            label: 'Spotify',
            url: 'https://open.spotify.com/artist/0iudDTKgNaU5SU9VF6P9oz?si=KOiQm57hSJyS5EzXSx4-0g'
          }
        }
      ]
    },
    timeline: {
      label: 'Trayectoria',
      title: 'Una línea de tiempo de impacto',
      description:
        'Combinando emprendimiento, liderazgo de ingeniería y construcción de comunidad para mantener la perspectiva equilibrada.',
      entries: [
        {
          period: 'Presente',
          role: 'CEO y Socio de Negocios',
          org: 'Culto al Perro Café y Taller Lobo y Osa',
          detail:
            'Apoyando equipos en crecimiento con diseño organizacional, revisiones de arquitectura y coaching basado en principios estoicos.'
        },
        {
          period: '2022 — 2025',
          role: 'Ingeniero de Software Senior e Ingeniero Fundador',
          org: 'Probably Genetic',
          detail:
            'Comencé como Ingeniero Fundador y crecí hasta ser Ingeniero de Software Senior para una startup respaldada por Y Combinator con el objetivo de encontrar más de 2000 pacientes con un trastorno genético raro y ayudarlos a obtener un diagnóstico.'
        },
        {
          period: '2020 — 2022',
          role: 'Fundador y Barista',
          org: 'Culto al Perro Café',
          detail:
            'Inicié un proyecto cafetero de barrio que combina hospitalidad, tostado artesanal y cultura local para crear un espacio social acogedor.'
        },
        {
          period: 'Anteriormente',
          role: 'Ingeniero de Software',
          org: 'Varios proyectos',
          detail:
            'Trabajé como ingeniero en varios proyectos, ayudándolos a lanzar productos y hacer crecer sus negocios.'
        }
      ]
    },
    newsletter: {
      label: 'Newsletter',
      title: 'Carta Stoica',
      description:
        'Ensayos breves sobre liderazgo, experimentos del campo y notas de lectura curadas. Enviado solo cuando hay sustancia.',
      placeholder: 'tu@email.com',
      button: 'Recibir cartas',
      note: 'Sin spam. Solo señal reflexiva.',
      success: 'Gracias. La próxima carta te encontrará pronto.'
    },
    newsletterLanding: {
      backLink: 'Volver al sitio',
      eyebrow: 'Carta Stoica',
      title: 'Una nota tranquila sobre liderazgo, sistemas y paciencia.',
      subtitle:
        'Ensayos breves en español. Solo cuando hay algo que vale la pena guardar.',
      highlights: [
        'Marco estoico para el trabajo moderno',
        'Experimentos de producto y operaciones',
        'Prompts cortos y prácticos para pensar mejor'
      ],
      quote: 'Sufrimos más en la imaginación que en la realidad.',
      quoteAuthor: 'Séneca',
      formTitle: 'Únete a la lista',
      formDescription: 'Un correo a la vez. Puedes salir cuando quieras.'
    },
    pensarClaroLanding: {
      eyebrow: 'Pensar claro',
      title: 'Pensar claro cuando el negocio pesa',
      subtitle:
        'Ideas cortas sobre dinero, energía y decisiones reales. Para founders que ya pagan nómina o están cerca de hacerlo.',
      highlights: [
        'Decidir con la cabeza fría (aunque estés cansado)',
        'Evitar errores caros que se repiten',
        'Ordenar el caos sin quemarte'
      ],
      subtleLine: 'Nada motivacional. Nada de humo.',
      ctaEyebrow: 'Newsletter',
      formTitle: 'Únete a la lista',
      formDescription: 'Un correo a la vez. Puedes salir cuando quieras.',
      formPlaceholder: 'tu@email.com',
      formButton: 'Recibir cartas',
      formFootnote: 'Sin spam. Solo señal útil.'
    },
    indieHack: {
      label: 'Indie Hack',
      title: 'Contador de proyectos',
      description:
        'Una vista viva de los proyectos que estoy construyendo, manteniendo y cerrando mientras sigo experimentando en público.',
      summaryLabel: 'Contador',
      activeProjects: 'Proyectos activos',
      inactiveProjects: 'Proyectos inactivos',
      projectGroupLabel: 'Proyectos',
      loading: 'Cargando datos de proyectos...',
      error: 'Los datos de proyectos no están disponibles por ahora. Intenta de nuevo en un momento.',
      empty: 'Todavía no hay proyectos disponibles.',
      emptyGroup: 'No hay proyectos en este grupo.',
      descriptionFallback: 'No hay descripción disponible.',
      dateUnavailable: 'Fecha no disponible',
      active: 'Activo',
      inactive: 'Inactivo',
      created: 'Creado',
      mmr: 'MRR',
      oneTime: 'Pago único',
      visitProject: 'Visitar proyecto',
      summary: {
        projects: 'proyectos',
        mmr: 'MRR',
        oneTime: 'Pago único'
      }
    },
    contact: {
      label: 'Contacto',
      title: 'Iniciar una conversación',
      description:
        'Comparte un poco de contexto y me pondré en contacto contigo en un plazo de dos días hábiles. El inglés o el español son bienvenidos.',
      form: {
        name: 'Nombre completo',
        email: 'Dirección de correo electrónico',
        message: '¿Cómo puedo ayudar?',
        purposeLabel: 'Enfoque',
        purposeOptions: [
          'Asesoría o coaching',
          'Liderazgo fraccional',
          'Nueva colaboración de proyecto',
          'Charlas / medios',
          'Otro'
        ],
        submit: 'Enviar mensaje',
        success: 'Mensaje recibido. Responderé pronto.'
      }
    },
    footer: {
      message: 'Tecnología construida con intención.',
      privacy: 'Política de privacidad'
    },
    privacyPolicy: {
      label: 'Política de privacidad',
      title: 'Política de privacidad',
      lastUpdated: 'Última actualización: 11 de diciembre de 2026',
      intro:
        'Esta política explica cómo OTFusion recopila, usa y protege información cuando visitas este sitio web, te suscribes al newsletter, contactas a José M. Salcido o usas la app ReefKeeper.',
      sections: [
        {
          title: 'Información recopilada',
          body: [
            'Cuando usas el formulario de contacto, el sitio puede recopilar tu nombre, correo electrónico, área de enfoque y mensaje para responder a tu solicitud.',
            'Cuando te suscribes al newsletter, el sitio puede recopilar tu correo electrónico y enviarlo al proveedor configurado para el newsletter.',
            'El sitio puede recopilar información básica de analítica, como vistas de página, detalles de dispositivo/navegador, referencia y ubicación general mediante herramientas de analítica con enfoque de privacidad.'
          ]
        },
        {
          title: 'Cómo se usa la información',
          body: [
            'La información se usa para responder mensajes, entregar correos solicitados del newsletter, entender el desempeño del sitio y mejorar el contenido y la experiencia del sitio web.',
            'Tu información no se vende. Solo se comparte con proveedores de servicio necesarios para operar este sitio, como herramientas de newsletter, analítica, hosting y flujos de contacto.'
          ]
        },
        {
          title: 'Cookies y analítica',
          body: [
            'Este sitio web puede usar cookies o tecnologías similares para analítica y funcionalidad básica. Puedes controlar las cookies desde la configuración de tu navegador.',
            'La analítica se usa para entender comportamiento agregado de visitantes y no tiene la intención de identificarte personalmente.'
          ]
        },
        {
          title: 'Retención de datos',
          body: [
            'Los mensajes del formulario de contacto y registros de suscripción al newsletter se conservan solo durante el tiempo razonablemente necesario para comunicación, operaciones, cumplimiento legal o fines legítimos del negocio.',
            'Puedes solicitar que tu información sea actualizada o eliminada, sujeto a requisitos legales u operativos.'
          ]
        },
        {
          title: 'Tus opciones',
          body: [
            'Puedes darte de baja del newsletter usando el enlace de cancelación incluido en cualquier correo.',
            'Puedes solicitar acceso, corrección o eliminación de información personal usando el formulario de contacto de este sitio.'
          ]
        },
        {
          title: 'App ReefKeeper',
          body: [
            'ReefKeeper funciona sin conexión. Tus acuarios, mediciones, tareas, notas y fotos se guardan en tu dispositivo y no se suben a nuestros servidores.',
            'La app envía analítica de uso anónima mediante TelemetryDeck, por ejemplo qué funciones se usan. Esta analítica nunca incluye nombres de acuarios, títulos de tareas, notas, fotos, mediciones exactas ni otro texto que escribas.',
            'Las compras las procesa Apple. RevenueCat se usa para confirmar tu estado de ReefKeeper Pro y asigna un ID de usuario anónimo de la app.',
            'Si eres miembro Pro y envías una solicitud de función, la app envía el título, la descripción y la categoría de tu solicitud, tu correo electrónico si decides agregarlo, y datos técnicos (versión de la app, versión de iOS, modelo de dispositivo, idioma y región, tipo de plan Pro y tu ID de usuario de RevenueCat). Las solicitudes llegan a nuestro propio servidor y se guardan en una hoja de Google privada. Solo se usan para planear nuevas funciones y, si agregaste un correo, para responderte.',
            'Para eliminar una solicitud que enviaste, contáctanos usando el formulario de este sitio.'
          ]
        },
        {
          title: 'Cambios a esta política',
          body: [
            'Esta política puede actualizarse ocasionalmente. La versión actualizada se publicará en esta página con una nueva fecha de última actualización.'
          ]
        }
      ],
      contactTitle: 'Contacto',
      contactBody:
        'Para preguntas o solicitudes de privacidad, usa el formulario de contacto en otfusion.org/contact.'
    },
    notFound: {
      label: 'Fuera del mapa',
      title: 'Esta página se quedó pensando.',
      description:
        'Regresemos al centro. Vuelve al inicio o súmate a Carta Stoica para recibir nuevos ensayos y experimentos.',
      ctaHome: 'Volver al inicio',
      ctaNewsletter: 'Ir a Carta Stoica'
    }
  }
}
