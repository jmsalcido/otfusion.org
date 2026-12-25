export type Locale = 'en' | 'es'
export type Translation = typeof translations.en

export const translations = {
  en: {
    nav: {
      home: 'Home',
      expertise: 'Expertise',
      ventures: 'Ventures',
      timeline: 'Timeline',
      indieHack: 'Indie Hack',
      contact: 'Contact',
      menu: 'Menu',
      navigation: 'Main navigation',
      language: 'Language',
      skip: 'Skip to content'
    },
    hero: {
      title: ['Engineering', 'leadership for', 'growing teams'],
      subtitle:
        'I help founders make architecture decisions, hire their first engineers, and coach new team leads.',
      highlight: 'Working worldwide',
      primaryCta: 'Start a conversation',
      secondaryCta: 'Join the newsletter'
    },
    expertise: {
      title: 'How I can help',
      details: 'What we cover',
      items: [
        {
          title: 'Fractional engineering leadership',
          body: 'I join your team part-time to guide architecture, hiring, and delivery.',
          highlights: [
            'Org design & engineering rituals',
            'Architecture and systems audits',
            'Executive partnership & reporting'
          ]
        },
        {
          title: 'Startup advisory',
          body: 'We test your product strategy, plan early hires, and prepare for investor questions.',
          highlights: [
            'Pre/post-seed technical diligence',
            'Hiring and leadership frameworks',
            'Board-level storytelling'
          ]
        },
        {
          title: 'Leadership coaching',
          body: 'I coach engineers and operators moving into leadership, individually or in small groups.',
          highlights: [
            'Mentorship sessions rooted in stoic principles',
            'Career architecture & narrative practice',
            'Accountability systems that feel humane'
          ]
        }
      ]
    },
    ventures: {
      title: 'Selected ventures',
      items: [
        {
          name: 'Culto al Perro Café',
          role: 'Co-founder & roaster',
          summary:
            'A neighborhood coffee shop and roastery built around local culture and hospitality.',
          imageUrl:
            'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=900&q=80&sat=-100',
          link: {
            label: 'perro.cafe',
            url: 'https://perro.cafe'
          }
        },
        {
          name: 'Taller Lobo y Osa',
          role: 'Partner engineer',
          summary: 'A software studio building products for regional and international companies.',
          imageUrl:
            'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=900&q=80&sat=-100',
          link: {
            label: 'loboyosa.com',
            url: 'https://loboyosa.com'
          }
        },
        {
          name: 'Juegathon',
          role: 'Founder',
          summary:
            'An annual charity stream that brings gamers in Hermosillo together to fund local causes.',
          imageUrl:
            'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=900&q=80&sat=-100',
          link: {
            label: 'juegathon.com',
            url: 'https://juegathon.com'
          }
        },
        {
          name: 'Urban Glow',
          role: 'Manager',
          summary:
            'An experimental music project exploring AI in creative direction and production.',
          imageUrl:
            'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=900&q=80&sat=-100',
          link: {
            label: 'Spotify',
            url: 'https://open.spotify.com/artist/0iudDTKgNaU5SU9VF6P9oz?si=KOiQm57hSJyS5EzXSx4-0g'
          }
        }
      ]
    },
    timeline: {
      title: 'Career timeline',
      description:
        '10+ years working with teams across engineering, entrepreneurship, and community projects.',
      entries: [
        {
          period: 'Present',
          role: 'CEO & Business Partner',
          org: 'Culto al Perro Café and Taller Lobo y Osa',
          detail:
            'I advise growing teams on organizational design, review architecture, and coach team leads.'
        },
        {
          period: '2022 — 2025',
          role: 'Founding Engineer, then Senior Software Engineer',
          org: 'Probably Genetic',
          detail:
            'I joined a startup backed by Y Combinator that aimed to help more than 2,000 people get a rare disease diagnosis.'
        },
        {
          period: '2020 — 2022',
          role: 'Founder & Barista',
          org: 'Culto al Perro Café',
          detail:
            'I started a neighborhood coffee project that brought together roasting, hospitality, and local culture.'
        },
        {
          period: 'Earlier',
          role: 'Software Engineer',
          org: 'Various ventures',
          detail: 'I helped teams ship software and grow their businesses.'
        }
      ]
    },
    newsletter: {
      title: 'Carta Stoica',
      description:
        'Short essays in Spanish on leadership, product decisions, and what I’m learning along the way.',
      placeholder: 'you@email.com',
      button: 'Subscribe',
      note: 'Unsubscribe whenever you like.',
      success: 'Thank you. The next letter will find you soon.',
      error: 'I couldn’t add your email. Please try again in a moment.',
      backLink: 'Back to site',
      topics: 'Inside the letters'
    },
    newsletterLanding: {
      title: 'Carta Stoica',
      subtitle:
        'I write short essays in Spanish about leadership, systems, and patience. I send a letter when I have something worth sharing.',
      highlights: [
        'Stoic framing for modern work',
        'Experiments from product and operations',
        'Short, practical prompts to think better'
      ],
      quote: 'We suffer more in imagination than in reality.',
      quoteAuthor: 'Seneca'
    },
    pensarClaroLanding: {
      title: 'Think clearly when the business weighs heavy',
      subtitle:
        'Short ideas about money, energy, and real decisions. For founders who already run payroll or are close to it.',
      highlights: [
        'Decide with a cool head (even when you are tired)',
        'Avoid expensive mistakes that repeat',
        'Bring order to the chaos without burning out'
      ],
      formButton: 'Receive letters'
    },
    indieHack: {
      title: 'Indie projects',
      description: 'Monthly recurring revenue (MRR) and one-time payments in US dollars.',
      active: 'Active',
      inactive: 'Inactive',
      activeTotal: 'Total for active projects',
      inactiveTotal: 'Total for inactive projects',
      project: 'Project',
      created: 'Created',
      mrr: 'MRR',
      oneTime: 'One-time',
      loading: 'Loading project data...',
      error: 'Project data is unavailable right now. Please try again shortly.',
      retry: 'Try again',
      empty: 'No projects are available yet.',
      emptyGroup: 'No projects in this group.',
      descriptionFallback: 'No description available.',
      untitled: 'Untitled project',
      dateUnavailable: 'Date unavailable',
      descriptions: {
        'App for brewing coffee enthusiasts.': 'A brewing app for coffee enthusiasts.',
        'App for aquarium enthusiasts to maintain their logs in a single place':
          'A single logbook for aquarium keepers.',
        'A small studio ledger app for indie teachers, salsa instructors, yoga teachers and other kind of pay-per-event or class':
          'A ledger for instructors who charge by class or event.'
      } as Record<string, string>
    },
    contact: {
      title: 'Start a conversation',
      description: 'Tell me what you’re working on and where you could use a hand.',
      response: 'I’ll reply within two business days.',
      languages: 'Write in English or Spanish.',
      form: {
        name: 'Full name',
        email: 'Email address',
        message: 'How can I help?',
        purposeLabel: 'Topic',
        purposeOptions: [
          'Advisory or coaching',
          'Fractional leadership',
          'New venture collaboration',
          'Speaking / media',
          'Other'
        ],
        submit: 'Send message',
        success: 'Message received. I will respond shortly.',
        purposePrompt: 'Choose a topic',
        sending: 'Sending…',
        error: 'Your message couldn’t be sent. Please try again in a moment.'
      }
    },
    footer: {
      privacy: 'Privacy Policy'
    },
    privacyPolicy: {
      title: 'Privacy Policy',
      lastUpdated: 'Last updated: December 25, 2026',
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
            'iCloud Sync is optional and off until you turn it on. If you turn it on, a copy of your aquariums, readings, tasks, care history, doses, livestock records, notes, and photos is also stored in your private iCloud database so your other devices can show them. We cannot access that database. Apple processes the data under its own privacy policy.',
            'You can turn iCloud Sync off at any time, which leaves the data on your devices and in iCloud. To remove the iCloud copy, choose Delete iCloud Data in the iCloud Sync settings.',
            'The app sends anonymous usage analytics through TelemetryDeck, such as which features are used. If you use iCloud Sync or the Mac app, they may also include whether sync was turned on or off, whether it finished or failed, approximate record counts and duration, and which chart overlays were used. These analytics never include tank names, task titles, notes, photos, exact readings, or other text you type.',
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
        'For privacy questions or requests, use the contact form at otfusion.org/contact.',
      contents: 'On this page'
    },
    notFound: {
      title: 'Page not found',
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
      contact: 'Contacto',
      menu: 'Menú',
      navigation: 'Navegación principal',
      language: 'Idioma',
      skip: 'Saltar al contenido'
    },
    hero: {
      title: ['Liderazgo de', 'ingeniería para', 'equipos en crecimiento'],
      subtitle:
        'Ayudo a fundadores a tomar decisiones de arquitectura, contratar a sus primeros ingenieros y formar líderes de equipo.',
      highlight: 'Colaborando en todo el mundo',
      primaryCta: 'Iniciar una conversación',
      secondaryCta: 'Recibir la newsletter'
    },
    expertise: {
      title: 'Cómo puedo ayudarte',
      details: 'Qué trabajamos',
      items: [
        {
          title: 'Liderazgo fraccional de ingeniería',
          body: 'Me integro a tu equipo a tiempo parcial para orientar la arquitectura, la contratación y las entregas.',
          highlights: [
            'Diseño organizacional y rituales de ingeniería',
            'Auditorías de arquitectura y sistemas',
            'Asociación ejecutiva y reportes'
          ]
        },
        {
          title: 'Asesoría para startups',
          body: 'Ponemos a prueba tu estrategia de producto y preparamos las primeras contrataciones y las conversaciones con inversionistas.',
          highlights: [
            'Diligencia técnica pre/post-seed',
            'Marcos de contratación y liderazgo',
            'Narrativas a nivel de consejo'
          ]
        },
        {
          title: 'Coaching de liderazgo',
          body: 'Acompaño a ingenieros y operadores que asumen roles de liderazgo, en sesiones individuales o grupos pequeños.',
          highlights: [
            'Sesiones de mentoría basadas en principios estoicos',
            'Arquitectura de carrera y práctica narrativa',
            'Sistemas de responsabilidad que se sienten humanos'
          ]
        }
      ]
    },
    ventures: {
      title: 'Proyectos destacados',
      items: [
        {
          name: 'Culto al Perro Café',
          role: 'Co-fundador y tostador',
          summary:
            'Proyecto cafetero de barrio que combina hospitalidad, tostado artesanal y cultura local para crear un espacio social acogedor.',
          imageUrl:
            'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=900&q=80&sat=-100',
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
          imageUrl:
            'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=900&q=80&sat=-100',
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
          imageUrl:
            'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=900&q=80&sat=-100',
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
          imageUrl:
            'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=900&q=80&sat=-100',
          link: {
            label: 'Spotify',
            url: 'https://open.spotify.com/artist/0iudDTKgNaU5SU9VF6P9oz?si=KOiQm57hSJyS5EzXSx4-0g'
          }
        }
      ]
    },
    timeline: {
      title: 'Trayectoria',
      description:
        'Más de 10 años colaborando con equipos de ingeniería, emprendimiento y proyectos comunitarios.',
      entries: [
        {
          period: 'Presente',
          role: 'CEO y Socio de Negocios',
          org: 'Culto al Perro Café y Taller Lobo y Osa',
          detail:
            'Apoyo a equipos en crecimiento con diseño organizacional, revisiones de arquitectura y coaching para líderes.'
        },
        {
          period: '2022 — 2025',
          role: 'Ingeniero fundador y después ingeniero de software sénior',
          org: 'Probably Genetic',
          detail:
            'Me sumé a una startup respaldada por Y Combinator cuya meta era ayudar a más de 2,000 personas a obtener un diagnóstico de enfermedad rara.'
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
          detail: 'Ayudé a equipos a lanzar productos de software y hacer crecer sus negocios.'
        }
      ]
    },
    newsletter: {
      title: 'Carta Stoica',
      description:
        'Ensayos breves en español sobre liderazgo, decisiones de producto y lo que voy aprendiendo en el camino.',
      placeholder: 'tu@email.com',
      button: 'Suscribirme',
      note: 'Puedes cancelar cuando quieras.',
      success: 'Gracias. La próxima carta te encontrará pronto.',
      error: 'No pude registrar tu correo. Vuelve a intentarlo en un momento.',
      backLink: 'Volver al sitio',
      topics: 'En las cartas'
    },
    newsletterLanding: {
      title: 'Carta Stoica',
      subtitle:
        'Escribo ensayos breves sobre liderazgo, sistemas y paciencia. Envío una carta cuando tengo algo que vale la pena compartir.',
      highlights: [
        'Marco estoico para el trabajo moderno',
        'Experimentos de producto y operaciones',
        'Prompts cortos y prácticos para pensar mejor'
      ],
      quote: 'Sufrimos más en la imaginación que en la realidad.',
      quoteAuthor: 'Séneca'
    },
    pensarClaroLanding: {
      title: 'Pensar claro cuando el negocio pesa',
      subtitle:
        'Ideas cortas sobre dinero, energía y decisiones reales. Para founders que ya pagan nómina o están cerca de hacerlo.',
      highlights: [
        'Decidir con la cabeza fría (aunque estés cansado)',
        'Evitar errores caros que se repiten',
        'Ordenar el caos sin quemarte'
      ],
      formButton: 'Recibir cartas'
    },
    indieHack: {
      title: 'Proyectos independientes',
      description:
        'Ingresos mensuales recurrentes (MRR) y pagos únicos en dólares estadounidenses.',
      active: 'Activos',
      inactive: 'Inactivos',
      activeTotal: 'Total de proyectos activos',
      inactiveTotal: 'Total de proyectos inactivos',
      project: 'Proyecto',
      created: 'Creado',
      mrr: 'MRR',
      oneTime: 'Pago único',
      loading: 'Cargando datos de proyectos...',
      error:
        'Los datos de proyectos no están disponibles por ahora. Intenta de nuevo en un momento.',
      retry: 'Reintentar',
      empty: 'Todavía no hay proyectos disponibles.',
      emptyGroup: 'No hay proyectos en este grupo.',
      descriptionFallback: 'No hay descripción disponible.',
      untitled: 'Proyecto sin título',
      dateUnavailable: 'Fecha no disponible',
      descriptions: {
        'App for brewing coffee enthusiasts.': 'Una app para preparar café.',
        'App for aquarium enthusiasts to maintain their logs in a single place':
          'Una bitácora para acuaristas.',
        'A small studio ledger app for indie teachers, salsa instructors, yoga teachers and other kind of pay-per-event or class':
          'Un registro de ingresos para quienes cobran por clase o evento.'
      } as Record<string, string>
    },
    contact: {
      title: 'Iniciar una conversación',
      description: 'Cuéntame en qué estás trabajando y en qué te puedo ayudar.',
      response: 'Te responderé en un plazo de dos días hábiles.',
      languages: 'Escríbeme en inglés o español.',
      form: {
        name: 'Nombre completo',
        email: 'Dirección de correo electrónico',
        message: '¿Cómo puedo ayudar?',
        purposeLabel: 'Tema',
        purposeOptions: [
          'Asesoría o coaching',
          'Liderazgo fraccional',
          'Nueva colaboración de proyecto',
          'Charlas / medios',
          'Otro'
        ],
        submit: 'Enviar mensaje',
        success: 'Mensaje recibido. Responderé pronto.',
        purposePrompt: 'Elige un tema',
        sending: 'Enviando…',
        error: 'No se pudo enviar tu mensaje. Vuelve a intentarlo en un momento.'
      }
    },
    footer: {
      privacy: 'Política de privacidad'
    },
    privacyPolicy: {
      title: 'Política de privacidad',
      lastUpdated: 'Última actualización: 25 de diciembre de 2026',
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
            'iCloud Sync es opcional y está desactivado hasta que lo actives. Si lo activas, también se guarda una copia de tus acuarios, mediciones, tareas, historial de cuidados, dosis, registros de animales, notas y fotos en tu base de datos privada de iCloud para que tus otros dispositivos puedan mostrarlos. No podemos acceder a esa base de datos. Apple procesa los datos según su propia política de privacidad.',
            'Puedes desactivar iCloud Sync en cualquier momento; los datos permanecen en tus dispositivos y en iCloud. Para eliminar la copia de iCloud, elige Delete iCloud Data en los ajustes de iCloud Sync.',
            'La app envía analítica de uso anónima mediante TelemetryDeck, por ejemplo qué funciones se usan. Si usas iCloud Sync o la app para Mac, también puede incluir si la sincronización se activó o desactivó, si terminó o falló, la cantidad aproximada de registros y su duración, y qué capas de las gráficas se usaron. Esta analítica nunca incluye nombres de acuarios, títulos de tareas, notas, fotos, mediciones exactas ni otro texto que escribas.',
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
        'Para preguntas o solicitudes de privacidad, usa el formulario de contacto en otfusion.org/contact.',
      contents: 'En esta página'
    },
    notFound: {
      title: 'Página no encontrada',
      description:
        'Regresemos al centro. Vuelve al inicio o súmate a Carta Stoica para recibir nuevos ensayos y experimentos.',
      ctaHome: 'Volver al inicio',
      ctaNewsletter: 'Ir a Carta Stoica'
    }
  }
} satisfies Record<Locale, unknown>
