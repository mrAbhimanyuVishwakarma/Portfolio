export const LANGUAGES = [
  { code: 'EN', label: 'English', langAttr: 'en' },
  { code: 'DE', label: 'German', langAttr: 'de' },
  { code: 'FR', label: 'French', langAttr: 'fr' },
  { code: 'ES', label: 'Spanish', langAttr: 'es' },
  { code: 'JA', label: 'Japanese', langAttr: 'ja' },
];

export const translations = {
  EN: {
    nav: {
      about: 'About',
      experience: 'Experience',
      projects: 'Projects',
      arcade: 'Arcade',
      contact: 'Contact',
    },
    mobile: {
      darkMode: 'Dark Mode',
      lightMode: 'Light Mode',
      privacyLegal: 'Privacy & Legal',
      copyright: '© 2026 Abhimanyu Vishwakarma. All rights reserved.',
    },
    contact: {
      sectionLabel: 'About Me',
      verified: 'Verified',
      linkedinPremium: 'LinkedIn Premium',
      role: 'Software Development Engineer',
      location: 'Bengaluru, Karnataka, India',
      contactLink: 'Contact',
      followers: 'Followers',
      connections: 'Connections',
      linkedinBtn: 'LinkedIn',
      greeting: "Hi,  I'm Abhimanyu",
      introHtml:
        '<strong>I</strong> specialize in designing high performance applications using <strong>Java, Spring Boot, Kafka,</strong> and <strong>Microservices</strong>. I <strong>love</strong> exploring <strong>new technologies</strong> to deliver impactful solutions. Let\'s <strong>connect</strong> and <strong>explore</strong> how I can contribute to your team\'s <strong>success</strong>!',
      resume: 'Resume',
      privacyLegal: 'Privacy & Legal',
      email: 'Email',
      github: 'GitHub',
      x: 'X (Twitter)',
      youtube: 'YouTube',
      emailCopied: 'Email copied to clipboard!',
    },
    experience: {
      approachLabel: 'My Approach',
      approaches: [
        {
          title: 'Planning First',
          desc: 'I believe in thorough planning and design before coding. Understanding requirements and mapping out solutions leads to better outcomes.',
        },
        {
          title: 'Working Together',
          desc: 'Collaboration and teamwork are at the heart of great software. I value open communication and shared knowledge to achieve common goals.',
        },
        {
          title: 'Hybrid Solutions',
          desc: 'I create versatile solutions that work across platforms and environments. Building adaptive systems that function anywhere, anytime.',
        },
      ],
      experienceLabel: 'My Experience',
      experiences: {
        'cognizant-sde': {
          role: 'Software Development Engineer',
          company: 'Cognizant (Travelers Insurance)',
          period: 'July 2024 – Present',
          description:
            'Engineered and containerized enterprise Java & Spring Boot microservices with Docker and Apache Kafka for event-driven workflows, boosting migration efficiency by 30% with a <0.1% defect rate. Automated Jira intake pipelines, artifact deployments, and comprehensive API testing suites using Python & PowerShell, cutting manual operational effort by 40%. Standardized end-to-end CI/CD release validations across UAT and production environments, leading root-cause analysis (RCA) to rapidly diagnose and resolve deployment anomalies.',
        },
        'cognizant-da': {
          role: 'Data Analyst Intern',
          company: 'Cognizant',
          period: 'January 2024 – June 2024',
          description:
            'Developed automated ETL workflows and optimized SQL analytical models to transform raw business data into actionable reporting. Designed and deployed interactive executive dashboards using Power BI and Tableau for real-time performance tracking and data-driven decision-making.',
        },
      },
      skillsLabel: 'My Skills',
      skillCategories: {
        frontend: 'Frontend',
        backend: 'Backend',
        tools: 'Tools',
      },
    },
    projects: {
      sectionLabel: 'My Work',
      public: 'Public',
      private: 'Private',
      live: 'Live →',
      download: 'Download →',
      github: 'GitHub →',
      privateGithub: 'Private GitHub →',
      privateGithubStatic: 'Private GitHub',
      moreTitle: 'See more projects from me',
      moreSubtitle: 'Explore repositories, open-source utilities & experiments on GitHub',
      moreAction: 'Explore on GitHub',
      items: {
        AxeDrobe: [
          'Built full-stack e-commerce order management system with independent user, product, purchase, inventory, notification modules for end-to-end workflow execution.',
          'Implemented Fast APIs using Java, Spring Boot, Typescript, MySQL, JPA-Hibernate, JWT authentication, oauth login, Kafka event flow communicate, Docker setup, and API documentation.',
          'Integrated a React frontend with server-side to support product browsing, checkout placement, inventory updates, and scalable microservices communication.',
        ],
        'Brownie Water Tracker': [
          'Built a playful cross-platform hydration tracker featuring Brownie the capybara, personalized daily goals, quick drink logging, progress history, streaks, reminders, and millilitre or fluid-ounce support.',
          'Developed an interactive mascot pool with six animated characters, optional Supabase cloud backup, and Google Play premium purchase support through RevenueCat.',
        ],
        AxePower: [
          'Built a modern Windows desktop application to automatically optimize laptop power plans based on charger connection status, featuring Eco, Smart, and Beast modes.',
          'Developed using C#, WPF, and .NET 8 with a premium Fluent Dark UI. Implemented strict MVVM architecture, background auto-switching, and safe powercfg modifications.',
        ],
        EatOne: [
          'Built a production-ready full-stack snack storefront with responsive product discovery, customer accounts, wishlists, persistent shopping bags, saved addresses, order history, and server-validated checkout flows.',
          'Engineered a protected owner dashboard for catalog, inventory, order, subscriber, and sales-insight management using an Express API, Supabase PostgreSQL, Vercel Functions, and Razorpay-ready payments.',
        ],
        SmoothCam: [
          'Built a real-time Windows virtual camera app that enhances webcam feeds up to 60 FPS and 4K resolution using motion-estimated frame generation and GPU upscalers.',
          'Engineered with C++, DirectShow virtual camera driver, OpenCV/DirectML processing, background segmentation blur, low-light boost, noise reduction, and smart auto-framing.',
        ],
        SyncNotes: [
          'Developed a lightweight Chrome browser extension and mobile companion web application for instant sticky notes and synchronized document previews across devices.',
          'Implemented zero-latency draggable floating UI, autosaving state persistence, PeerJS-powered real-time synchronization, and multi-format document preview support.',
        ],
        AuraTube: [
          'Built a full-stack video utility application using React front-end development and FastAPI layer for YouTube video and playlist workflow execution. Designed applications for handling video requests, handling status updates, file operations, and smooth frontend-backend communication.',
          'Integrated yt-dlp, FFmpeg, Google APIs, and Server-Sent Events to improve video processing, real-time progress tracking, and Google Drive upload.',
        ],
        HouseHelp_dgp: [
          'Engineered a zero-latency, mobile-first web platform connecting households with background-verified domestic help (cooks, housemaids, babysitters, elderly caretakers) in Durgapur.',
          'Implemented a real-time dynamic pricing calculation engine based on municipal living indices, quick-match booking funnels, and instant WhatsApp booking dispatch.',
        ],
      },
    },
    footer: {
      subtitle: 'Building scalable systems and digital solutions',
      copyright: '© 2026 Abhimanyu Vishwakarma. All rights reserved.',
      legalNotice: 'Legal Notice',
      privacyPolicy: 'Privacy Policy',
      madeIn: 'Made in Bengaluru, India 🇮🇳',
    },
    legal: {
      title: 'Privacy & Legal Notice',
      understood: 'Understood',
      termsTitle: 'Legal Notice & Terms',
      copyrightBold: 'Copyright © 2026 Abhimanyu Vishwakarma.',
      copyrightText: 'All rights reserved.',
      ipBold: 'Portfolio Intellectual Property:',
      ipText:
        'All original engineering code, interface designs, interactive prototypes, and architectural concepts authored on this portfolio are the proprietary intellectual property of Abhimanyu Vishwakarma unless otherwise explicitly credited.',
      demoBold: 'External Project Demo Usage:',
      demoText:
        'Third-party company names, technology trademarks, and platform logos (such as Java, Spring Boot, Apache Kafka, React, Docker, and AWS) are property of their respective owners. Their mention signifies technical experience and demonstrative capability, not direct endorsement.',
      privacyTitle: 'Privacy Policy',
      cookiesBold: 'Zero Tracking Cookies:',
      cookiesText:
        'This website operates with a strict privacy-first posture. No third-party tracking cookies, fingerprinting mechanisms, or advertising analytics scripts are loaded or executed.',
      storageBold: 'Local-Only Theme Storage:',
      storageText:
        'Your visual preference (monochrome dark or light theme) is persisted exclusively on your local device via standard browser localStorage. No preference data or analytics ever leave your browser.',
      commBold: 'Voluntary Direct Communication:',
      commText:
        'If you contact me directly via email or professional profiles, your email address and message contents are kept strictly confidential. They are utilized solely to respond to your inquiry and are never sold, rented, or distributed.',
      linksBold: 'External Links Disclaimer:',
      linksText:
        'Outbound links connect to external platforms (including GitHub, LinkedIn, and live project deployments). Once you navigate beyond this domain, their respective terms of service and privacy practices apply.',
    },
    contactPage: {
      title: 'Contact',
      letsConnect: "Let's Connect",
      reachOut: 'Feel free to reach out for collaborations or just to say hi!',
      emailBtn: 'Email',
      linkedinBtn: 'LinkedIn',
      nameLabel: 'Name',
      namePlaceholder: 'Your name',
      emailLabel: 'Email',
      emailPlaceholder: 'Your email',
      subjectLabel: 'Subject',
      subjectPlaceholder: 'Subject',
      messageLabel: 'Message',
      messagePlaceholder: 'Your message',
      consentPrefix: 'I agree that my details are processed to answer my request, as described in the ',
      privacyPolicyLink: 'privacy policy',
      rateLimitWait: 'Please wait {time} before sending another message.',
      sending: 'Sending...',
      sendBtn: 'Send Message',
      successMsg: '✓ Thank you! Your message has been sent successfully.',
      errorMsg: '✕ An error occurred while sending. Please email directly at {email}.',
      rateLimitMsg: '⚠ Rate limit reached. Please wait before submitting another message.',
    },
    arcade: {
      hubBadge: '🕹️ Arcade Game Hub',
      selectTitle: 'Select a Game to Play',
      selectSubtitle: 'Choose an arcade mini-game to launch in the interactive arena below.',
      ballTitle: 'Ball Striker Challenge',
      ballDesc:
        'Physics-driven shooting game. Slingshot or swipe the ball, hit the top net or hoop, and switch ball skins!',
      launchGame: 'Launch Game 🎯',
      livePlayable: 'Live Playable',
      f1Title: 'F1 Speed Sprint',
      f1Desc:
        '3D Grand Prix arcade racer inspired by Super Star Car. Battle 7 AI rivals, hit curves, activate DRS Nitro, and claim P1!',
      launchF1: 'Launch F1 Sprint 🏎️',
      jetTitle: 'Sky Strike: Fighter Jet',
      jetDesc:
        'Supersonic aerial combat shooter. Engage enemy squadrons, dodge barrages, collect weapon upgrades, and defeat bosses!',
      launchJet: 'Launch Sky Strike ✈️',
      backToPortfolio: 'Back to Portfolio',
      selectGameBtn: '🕹️ Select Game',
      arcadeZone: 'Arcade Zone',
      pageTitle: 'Arcade & Mini Games',
      pageSubtitle:
        'Interactive games built right into the browser. Pull back and release to shoot the ball into the top goal, or choose another game above!',
    },
  },

  DE: {
    nav: {
      about: 'Über mich',
      experience: 'Erfahrung',
      projects: 'Projekte',
      arcade: 'Arcade',
      contact: 'Kontakt',
    },
    mobile: {
      darkMode: 'Dunkelmodus',
      lightMode: 'Hellmodus',
      privacyLegal: 'Datenschutz & Rechtliches',
      copyright: '© 2026 Abhimanyu Vishwakarma. Alle Rechte vorbehalten.',
    },
    contact: {
      sectionLabel: 'Über mich',
      verified: 'Verifiziert',
      linkedinPremium: 'LinkedIn Premium',
      role: 'Software-Entwicklungsingenieur',
      location: 'Bengaluru, Karnataka, Indien',
      contactLink: 'Kontakt',
      followers: 'Follower',
      connections: 'Kontakte',
      linkedinBtn: 'LinkedIn',
      greeting: 'Hallo, ich bin Abhimanyu',
      introHtml:
        '<strong>Ich</strong> bin spezialisiert auf die Entwicklung leistungsstarker Anwendungen mit <strong>Java, Spring Boot, Kafka</strong> und <strong>Microservices</strong>. Ich <strong>liebe</strong> es, <strong>neue Technologien</strong> zu entdecken, um wirkungsvolle Lösungen zu liefern. Lassen Sie uns <strong>vernetzen</strong> und <strong>erkunden</strong>, wie ich zum <strong>Erfolg</strong> Ihres Teams beitragen kann!',
      resume: 'Lebenslauf',
      privacyLegal: 'Datenschutz & Rechtliches',
      email: 'E-Mail',
      github: 'GitHub',
      x: 'X (Twitter)',
      youtube: 'YouTube',
      emailCopied: 'E-Mail in die Zwischenablage kopiert!',
    },
    experience: {
      approachLabel: 'Mein Ansatz',
      approaches: [
        {
          title: 'Planung zuerst',
          desc: 'Ich glaube an gründliche Planung und Design vor dem Programmieren. Anforderungen zu verstehen und Lösungen zu strukturieren führt zu besseren Ergebnissen.',
        },
        {
          title: 'Zusammenarbeit',
          desc: 'Kollaboration und Teamarbeit sind das Herzstück großartiger Software. Ich schätze offene Kommunikation und geteiltes Wissen für gemeinsame Ziele.',
        },
        {
          title: 'Hybride Lösungen',
          desc: 'Ich entwickle vielseitige Lösungen für verschiedene Plattformen und Umgebungen – adaptive Systeme, die überall und jederzeit funktionieren.',
        },
      ],
      experienceLabel: 'Meine Erfahrung',
      experiences: {
        'cognizant-sde': {
          role: 'Software Development Engineer',
          company: 'Cognizant (Travelers Insurance)',
          period: 'Juli 2024 – Heute',
          description:
            'Entwicklung und Containerisierung von Enterprise-Java- & Spring-Boot-Microservices mit Docker und Apache Kafka für ereignisgesteuerte Workflows, wodurch die Migrationseffizienz um 30 % bei einer Fehlerquote von <0,1 % gesteigert wurde. Automatisierung von Jira-Intake-Pipelines, Artefakt-Deployments und API-Test-Suites mit Python & PowerShell, was den manuellen Aufwand um 40 % reduzierte. Standardisierung von CI/CD-Release-Validierungen in UAT- und Produktionsumgebungen inklusive Root-Cause-Analysis (RCA).',
        },
        'cognizant-da': {
          role: 'Data Analyst Praktikant',
          company: 'Cognizant',
          period: 'Januar 2024 – Juni 2024',
          description:
            'Entwicklung automatisierter ETL-Workflows und Optimierung von SQL-Analysemodellen zur Umwandlung roher Geschäftsdaten in aussagekräftige Berichte. Gestaltung interaktiver Management-Dashboards mit Power BI und Tableau für Echtzeit-Tracking und datengestützte Entscheidungen.',
        },
      },
      skillsLabel: 'Meine Fähigkeiten',
      skillCategories: {
        frontend: 'Frontend',
        backend: 'Backend',
        tools: 'Werkzeuge',
      },
    },
    projects: {
      sectionLabel: 'Meine Arbeit',
      public: 'Öffentlich',
      private: 'Privat',
      live: 'Live →',
      download: 'Download →',
      github: 'GitHub →',
      privateGithub: 'Privates GitHub →',
      privateGithubStatic: 'Privates GitHub',
      moreTitle: 'Weitere Projekte entdecken',
      moreSubtitle: 'Repositories, Open-Source-Tools & Experimente auf GitHub erkunden',
      moreAction: 'Auf GitHub ansehen',
      items: {
        AxeDrobe: [
          'Full-Stack-E-Commerce-Auftragsverwaltungssystem mit unabhängigen Modulen für Benutzer, Produkte, Einkauf, Lagerbestand und Benachrichtigungen entwickelt.',
          'Schnelle APIs mit Java, Spring Boot, TypeScript, MySQL, JPA-Hibernate, JWT-Authentifizierung, OAuth-Login, Kafka-Events, Docker-Setup und API-Dokumentation umgesetzt.',
          'React-Frontend für Produktsuche, Checkout, Bestandsaktualisierungen und skalierbare Microservice-Kommunikation integriert.',
        ],
        'Brownie Water Tracker': [
          'Plattformübergreifender Trink-Tracker mit dem Capybara Brownie, persönlichen Tageszielen, schneller Getränkeerfassung, Verlauf, Serien, Erinnerungen und ml/oz-Unterstützung.',
          'Interaktiver Maskottchen-Pool mit sechs animierten Charakteren, optionalem Supabase-Cloud-Backup und Google-Play-Premium-Unterstützung via RevenueCat.',
        ],
        AxePower: [
          'Moderne Windows-Desktop-App zur automatischen Optimierung von Laptop-Energiesparplänen je nach Ladestatus mit Eco-, Smart- und Beast-Modus.',
          'Entwickelt mit C#, WPF und .NET 8 in Fluent Dark UI, strikter MVVM-Architektur, automatischem Hintergrundwechsel und sicheren powercfg-Anpassungen.',
        ],
        EatOne: [
          'Produktionsreifer Full-Stack-Snack-Storefront mit responsiver Produktsuche, Kundenkonten, Wunschlisten, persistenten Warenkörben, Adressbuch, Bestellhistorie und servervalidiertem Checkout.',
          'Geschütztes Owner-Dashboard für Katalog-, Lager-, Bestell-, Abonnenten- und Umsatzverwaltung mit Express-API, Supabase PostgreSQL, Vercel Functions und Razorpay-Anbindung.',
        ],
        SmoothCam: [
          'Echtzeit-Windows-Virtual-Camera-App, die Webcam-Feeds mit bewegungsgeschätzter Frame-Generierung und GPU-Upscalern auf bis zu 60 FPS und 4K verbessert.',
          'Entwickelt mit C++, DirectShow-Treiber, OpenCV/DirectML, Hintergrundunschärfe, Low-Light-Boost, Rauschunterdrückung und smartem Auto-Framing.',
        ],
        SyncNotes: [
          'Leichtgewichtige Chrome-Erweiterung und mobile Companion-Web-App für sofortige Haftnotizen und synchronisierte Dokumentvorschauen über Geräte hinweg.',
          'Verzögerungsfreie ziehbare Floating-UI, automatische Speicherung, Echtzeit-Synchronisierung über PeerJS und Unterstützung mehrerer Dokumentformate.',
        ],
        AuraTube: [
          'Full-Stack-Video-Utility mit React-Frontend und FastAPI-Backend für YouTube-Video- und Playlist-Workflows inklusive Statusupdates und Dateioperationen.',
          'Integration von yt-dlp, FFmpeg, Google APIs und Server-Sent Events für Videoverarbeitung, Echtzeit-Fortschritt und Google-Drive-Upload.',
        ],
        HouseHelp_dgp: [
          'Mobile-First-Webplattform ohne Latenz, die Haushalte in Durgapur mit verifizierten Haushaltshilfen (Köche, Reinigungskräfte, Babysitter, Seniorenbetreuung) verbindet.',
          'Dynamische Echtzeit-Preisberechnung basierend auf lokalen Lebenshaltungsindizes, Quick-Match-Buchung und sofortigem WhatsApp-Versand.',
        ],
      },
    },
    footer: {
      subtitle: 'Skalierbare Systeme und digitale Lösungen entwickeln',
      copyright: '© 2026 Abhimanyu Vishwakarma. Alle Rechte vorbehalten.',
      legalNotice: 'Impressum & Rechtliches',
      privacyPolicy: 'Datenschutz',
      madeIn: 'Entwickelt in Bengaluru, Indien 🇮🇳',
    },
    legal: {
      title: 'Datenschutz & Rechtliche Hinweise',
      understood: 'Verstanden',
      termsTitle: 'Rechtliche Hinweise & Bedingungen',
      copyrightBold: 'Copyright © 2026 Abhimanyu Vishwakarma.',
      copyrightText: 'Alle Rechte vorbehalten.',
      ipBold: 'Geistiges Eigentum des Portfolios:',
      ipText:
        'Alle auf diesem Portfolio erstellten Originalcodes, Interface-Designs, interaktiven Prototypen und Architekturkonzepte sind geistiges Eigentum von Abhimanyu Vishwakarma, sofern nicht ausdrücklich anders angegeben.',
      demoBold: 'Verwendung externer Projektdemos:',
      demoText:
        'Namen von Drittunternehmen, Technologiemarken und Plattformlogos (wie Java, Spring Boot, Apache Kafka, React, Docker und AWS) sind Eigentum ihrer jeweiligen Inhaber und dienen ausschließlich der Veranschaulichung technischer Erfahrung.',
      privacyTitle: 'Datenschutzerklärung',
      cookiesBold: 'Keine Tracking-Cookies:',
      cookiesText:
        'Diese Website arbeitet streng datenschutzorientiert. Es werden keine Tracking-Cookies von Drittanbietern, Fingerprinting-Mechanismen oder Werbe-Analysen geladen.',
      storageBold: 'Nur lokale Speicherung:',
      storageText:
        'Ihre Darstellungs- und Spracheinstellung wird ausschließlich lokal über standardmäßiges localStorage in Ihrem Browser gespeichert. Es verlassen keine Daten Ihren Browser.',
      commBold: 'Freiwillige direkte Kommunikation:',
      commText:
        'Wenn Sie mich direkt per E-Mail oder über berufliche Profile kontaktieren, werden Ihre E-Mail-Adresse und Nachricht streng vertraulich behandelt und ausschließlich zur Beantwortung Ihrer Anfrage genutzt.',
      linksBold: 'Hinweis zu externen Links:',
      linksText:
        'Ausgehende Links führen zu externen Plattformen (wie GitHub, LinkedIn und Live-Demos). Nach dem Verlassen dieser Domain gelten deren jeweilige Datenschutzbestimmungen.',
    },
    contactPage: {
      title: 'Kontakt',
      letsConnect: 'Vernetzen wir uns',
      reachOut: 'Melden Sie sich gerne für Kooperationen oder einfach für ein Hallo!',
      emailBtn: 'E-Mail',
      linkedinBtn: 'LinkedIn',
      nameLabel: 'Name',
      namePlaceholder: 'Ihr Name',
      emailLabel: 'E-Mail',
      emailPlaceholder: 'Ihre E-Mail',
      subjectLabel: 'Betreff',
      subjectPlaceholder: 'Betreff',
      messageLabel: 'Nachricht',
      messagePlaceholder: 'Ihre Nachricht',
      consentPrefix: 'Ich stimme zu, dass meine Angaben zur Beantwortung meiner Anfrage verarbeitet werden, wie in der ',
      privacyPolicyLink: 'Datenschutzerklärung',
      rateLimitWait: 'Bitte warten Sie {time}, bevor Sie eine weitere Nachricht senden.',
      sending: 'Wird gesendet...',
      sendBtn: 'Nachricht senden',
      successMsg: '✓ Vielen Dank! Ihre Nachricht wurde erfolgreich gesendet.',
      errorMsg: '✕ Fehler beim Senden. Bitte schreiben Sie direkt an {email}.',
      rateLimitMsg: '⚠ Limit erreicht. Bitte warten Sie, bevor Sie erneut senden.',
    },
    arcade: {
      hubBadge: '🕹️ Arcade-Spielehub',
      selectTitle: 'Spiel auswählen',
      selectSubtitle: 'Wählen Sie ein Arcade-Minispiel für die interaktive Arena unten.',
      ballTitle: 'Ball Striker Challenge',
      ballDesc:
        'Physikbasiertes Schießspiel. Ziehen oder wischen Sie den Ball, treffen Sie das obere Tor oder den Korb und wechseln Sie Ball-Skins!',
      launchGame: 'Spiel starten 🎯',
      livePlayable: 'Direkt spielbar',
      f1Title: 'F1 Speed Sprint',
      f1Desc:
        '3D-Grand-Prix-Arcade-Racer. Kämpfen Sie gegen 7 KI-Rivalen, meistern Sie Kurven, aktivieren Sie DRS-Nitro und holen Sie P1!',
      launchF1: 'F1 Sprint starten 🏎️',
      jetTitle: 'Sky Strike: Fighter Jet',
      jetDesc:
        'Überschall-Luftkampf-Shooter. Bekämpfen Sie feindliche Staffeln, weichen Sie Salven aus, sammeln Sie Upgrades und besiegen Sie Bosse!',
      launchJet: 'Sky Strike starten ✈️',
      backToPortfolio: 'Zurück zum Portfolio',
      selectGameBtn: '🕹️ Spiel wählen',
      arcadeZone: 'Arcade-Zone',
      pageTitle: 'Arcade & Minispiele',
      pageSubtitle:
        'Interaktive Spiele direkt im Browser. Zurückziehen und loslassen, um ins obere Tor zu schießen, oder oben ein anderes Spiel wählen!',
    },
  },

  FR: {
    nav: {
      about: 'À propos',
      experience: 'Expérience',
      projects: 'Projets',
      arcade: 'Arcade',
      contact: 'Contact',
    },
    mobile: {
      darkMode: 'Mode sombre',
      lightMode: 'Mode clair',
      privacyLegal: 'Confidentialité & Mentions',
      copyright: '© 2026 Abhimanyu Vishwakarma. Tous droits réservés.',
    },
    contact: {
      sectionLabel: 'À propos de moi',
      verified: 'Vérifié',
      linkedinPremium: 'LinkedIn Premium',
      role: 'Ingénieur Développement Logiciel',
      location: 'Bengaluru, Karnataka, Inde',
      contactLink: 'Contact',
      followers: 'Abonnés',
      connections: 'Relations',
      linkedinBtn: 'LinkedIn',
      greeting: 'Bonjour, je suis Abhimanyu',
      introHtml:
        '<strong>Je</strong> suis spécialisé dans la conception d\'applications haute performance avec <strong>Java, Spring Boot, Kafka</strong> et les <strong>Microservices</strong>. J\'<strong>adore</strong> explorer de <strong>nouvelles technologies</strong> pour créer des solutions percutantes. <strong>Connectons-nous</strong> et <strong>explorons</strong> comment je peux contribuer au <strong>succès</strong> de votre équipe !',
      resume: 'CV',
      privacyLegal: 'Confidentialité & Mentions',
      email: 'E-mail',
      github: 'GitHub',
      x: 'X (Twitter)',
      youtube: 'YouTube',
      emailCopied: 'E-mail copié dans le presse-papiers !',
    },
    experience: {
      approachLabel: 'Mon Approche',
      approaches: [
        {
          title: 'Planifier d\'abord',
          desc: 'Je crois en une planification et une conception rigoureuses avant de coder. Comprendre les besoins et structurer les solutions mène à de meilleurs résultats.',
        },
        {
          title: 'Travailler ensemble',
          desc: 'La collaboration et l\'esprit d\'équipe sont au cœur d\'un excellent logiciel. Je valorise la communication ouverte et le partage des connaissances.',
        },
        {
          title: 'Solutions Hybrides',
          desc: 'Je crée des solutions polyvalentes adaptées à toutes les plateformes et environnements — des systèmes évolutifs qui fonctionnent partout, à tout moment.',
        },
      ],
      experienceLabel: 'Mon Expérience',
      experiences: {
        'cognizant-sde': {
          role: 'Ingénieur Développement Logiciel',
          company: 'Cognizant (Travelers Insurance)',
          period: 'Juillet 2024 – Présent',
          description:
            'Conception et conteneurisation de microservices Java & Spring Boot avec Docker et Apache Kafka pour des flux événementiels, augmentant l\'efficacité de migration de 30 % avec un taux de défauts <0,1 %. Automatisation des pipelines Jira, déploiements d\'artefacts et suites de tests API en Python & PowerShell, réduisant l\'effort manuel de 40 %. Standardisation des validations CI/CD en UAT et production avec analyse des causes profondes (RCA).',
        },
        'cognizant-da': {
          role: 'Stagiaire Analyste de Données',
          company: 'Cognizant',
          period: 'Janvier 2024 – Juin 2024',
          description:
            'Développement de flux ETL automatisés et optimisation de modèles analytiques SQL pour transformer les données brutes en rapports exploitables. Conception de tableaux de bord interactifs avec Power BI et Tableau pour le suivi en temps réel.',
        },
      },
      skillsLabel: 'Mes Compétences',
      skillCategories: {
        frontend: 'Frontend',
        backend: 'Backend',
        tools: 'Outils',
      },
    },
    projects: {
      sectionLabel: 'Mes Projets',
      public: 'Public',
      private: 'Privé',
      live: 'Voir →',
      download: 'Télécharger →',
      github: 'GitHub →',
      privateGithub: 'GitHub privé →',
      privateGithubStatic: 'GitHub privé',
      moreTitle: 'Voir plus de projets',
      moreSubtitle: 'Explorez mes dépôts, utilitaires open-source et expérimentations sur GitHub',
      moreAction: 'Explorer sur GitHub',
      items: {
        AxeDrobe: [
          'Système e-commerce full-stack de gestion des commandes avec modules indépendants pour utilisateurs, produits, achats, stocks et notifications.',
          'API rapides avec Java, Spring Boot, TypeScript, MySQL, JPA-Hibernate, JWT, OAuth, événements Kafka, Docker et documentation API.',
          'Frontend React intégré pour la navigation catalogue, le passage en caisse, la mise à jour des stocks et la communication microservices.',
        ],
        'Brownie Water Tracker': [
          'Application multiplateforme ludique de suivi d\'hydratation avec Brownie le capybara, objectifs quotidiens, journal rapide, séries, rappels et support ml/oz.',
          'Six mascottes animées, sauvegarde cloud Supabase optionnelle et support d\'achats premium Google Play via RevenueCat.',
        ],
        AxePower: [
          'Application Windows moderne optimisant automatiquement les plans d\'alimentation selon l\'état du chargeur (modes Eco, Smart et Beast).',
          'Développée en C#, WPF et .NET 8 avec interface Fluent Dark, architecture MVVM stricte, commutation automatique et modifications powercfg sécurisées.',
        ],
        EatOne: [
          'Boutique de snacks full-stack prête pour la production avec découverte produit, comptes clients, favoris, paniers persistants, adresses enregistrées et paiement validé côté serveur.',
          'Tableau de bord propriétaire protégé pour catalogue, stocks, commandes, abonnés et ventes via API Express, Supabase PostgreSQL, Vercel Functions et Razorpay.',
        ],
        SmoothCam: [
          'Caméra virtuelle Windows en temps réel améliorant les flux webcam jusqu\'à 60 FPS et 4K grâce à la génération d\'images et l\'upscaling GPU.',
          'Développée en C++, pilote DirectShow, traitement OpenCV/DirectML, flou d\'arrière-plan, mode basse lumière, réduction du bruit et cadrage automatique.',
        ],
        SyncNotes: [
          'Extension Chrome légère et application web compagnon mobile pour notes instantanées et aperçus de documents synchronisés entre appareils.',
          'Interface flottante sans latence, sauvegarde automatique, synchronisation temps réel via PeerJS et prévisualisation multi-formats.',
        ],
        AuraTube: [
          'Application utilitaire vidéo full-stack avec frontend React et couche FastAPI pour la gestion de vidéos et playlists YouTube.',
          'Intégration de yt-dlp, FFmpeg, API Google et Server-Sent Events pour le traitement vidéo, le suivi en direct et l\'envoi sur Google Drive.',
        ],
        HouseHelp_dgp: [
          'Plateforme web mobile-first sans latence reliant les foyers de Durgapur à du personnel domestique vérifié (cuisiniers, aides ménagères, baby-sitters, aides aux seniors).',
          'Moteur de tarification dynamique en temps réel, réservation rapide et envoi instantané via WhatsApp.',
        ],
      },
    },
    footer: {
      subtitle: 'Concevoir des systèmes évolutifs et des solutions numériques',
      copyright: '© 2026 Abhimanyu Vishwakarma. Tous droits réservés.',
      legalNotice: 'Mentions légales',
      privacyPolicy: 'Confidentialité',
      madeIn: 'Créé à Bengaluru, Inde 🇮🇳',
    },
    legal: {
      title: 'Confidentialité & Mentions Légales',
      understood: 'Compris',
      termsTitle: 'Mentions Légales & Conditions',
      copyrightBold: 'Copyright © 2026 Abhimanyu Vishwakarma.',
      copyrightText: 'Tous droits réservés.',
      ipBold: 'Propriété intellectuelle du portfolio :',
      ipText:
        'Tous les codes, designs d\'interface, prototypes interactifs et concepts architecturaux originaux de ce portfolio sont la propriété exclusive d\'Abhimanyu Vishwakarma, sauf mention contraire.',
      demoBold: 'Utilisation des démos de projets externes :',
      demoText:
        'Les noms d\'entreprises, marques technologiques et logos tiers (tels que Java, Spring Boot, Apache Kafka, React, Docker et AWS) appartiennent à leurs propriétaires respectifs et illustrent uniquement mon expérience technique.',
      privacyTitle: 'Politique de Confidentialité',
      cookiesBold: 'Zéro cookie de suivi :',
      cookiesText:
        'Ce site adopte une approche stricte axée sur la vie privée. Aucun cookie de suivi tiers, empreinte numérique ou script publicitaire n\'est exécuté.',
      storageBold: 'Stockage local uniquement :',
      storageText:
        'Vos préférences visuelles et linguistiques sont enregistrées uniquement sur votre appareil via localStorage. Aucune donnée ne quitte votre navigateur.',
      commBold: 'Communication directe volontaire :',
      commText:
        'Si vous me contactez par e-mail ou via mes profils professionnels, votre adresse et votre message restent strictement confidentiels et ne sont jamais vendus ni partagés.',
      linksBold: 'Avertissement sur les liens externes :',
      linksText:
        'Les liens sortants mènent vers des plateformes externes (GitHub, LinkedIn, démos en ligne) soumises à leurs propres politiques de confidentialité.',
    },
    contactPage: {
      title: 'Contact',
      letsConnect: 'Restons en contact',
      reachOut: 'N\'hésitez pas à me contacter pour collaborer ou simplement dire bonjour !',
      emailBtn: 'E-mail',
      linkedinBtn: 'LinkedIn',
      nameLabel: 'Nom',
      namePlaceholder: 'Votre nom',
      emailLabel: 'E-mail',
      emailPlaceholder: 'Votre e-mail',
      subjectLabel: 'Sujet',
      subjectPlaceholder: 'Sujet',
      messageLabel: 'Message',
      messagePlaceholder: 'Votre message',
      consentPrefix: 'J\'accepte que mes informations soient traitées pour répondre à ma demande, selon la ',
      privacyPolicyLink: 'politique de confidentialité',
      rateLimitWait: 'Veuillez patienter {time} avant d\'envoyer un autre message.',
      sending: 'Envoi...',
      sendBtn: 'Envoyer le message',
      successMsg: '✓ Merci ! Votre message a bien été envoyé.',
      errorMsg: '✕ Une erreur est survenue. Veuillez écrire directement à {email}.',
      rateLimitMsg: '⚠ Limite atteinte. Veuillez patienter avant de renvoyer un message.',
    },
    arcade: {
      hubBadge: '🕹️ Hub de Jeux Arcade',
      selectTitle: 'Choisissez un jeu',
      selectSubtitle: 'Sélectionnez un mini-jeu d\'arcade à lancer dans l\'arène ci-dessous.',
      ballTitle: 'Ball Striker Challenge',
      ballDesc:
        'Jeu de tir basé sur la physique. Lancez le ballon, visez le filet ou le panier et changez de skin !',
      launchGame: 'Lancer le jeu 🎯',
      livePlayable: 'Jouable en direct',
      f1Title: 'F1 Speed Sprint',
      f1Desc:
        'Course d\'arcade Grand Prix 3D. Affrontez 7 rivaux IA, négociez les virages, activez le DRS Nitro et prenez la P1 !',
      launchF1: 'Lancer F1 Sprint 🏎️',
      jetTitle: 'Sky Strike: Fighter Jet',
      jetDesc:
        'Jeu de combat aérien supersonique. Affrontez des escadrons ennemis, esquivez les tirs et battez les boss !',
      launchJet: 'Lancer Sky Strike ✈️',
      backToPortfolio: 'Retour au Portfolio',
      selectGameBtn: '🕹️ Choisir un jeu',
      arcadeZone: 'Zone Arcade',
      pageTitle: 'Arcade & Mini-Jeux',
      pageSubtitle:
        'Jeux interactifs directement dans le navigateur. Tirez et relâchez pour marquer dans le but du haut, ou choisissez un autre jeu ci-dessus !',
    },
  },

  ES: {
    nav: {
      about: 'Sobre mí',
      experience: 'Experiencia',
      projects: 'Proyectos',
      arcade: 'Arcade',
      contact: 'Contacto',
    },
    mobile: {
      darkMode: 'Modo oscuro',
      lightMode: 'Modo claro',
      privacyLegal: 'Privacidad y Aviso Legal',
      copyright: '© 2026 Abhimanyu Vishwakarma. Todos los derechos reservados.',
    },
    contact: {
      sectionLabel: 'Sobre mí',
      verified: 'Verificado',
      linkedinPremium: 'LinkedIn Premium',
      role: 'Ingeniero de Desarrollo de Software',
      location: 'Bengaluru, Karnataka, India',
      contactLink: 'Contacto',
      followers: 'Seguidores',
      connections: 'Contactos',
      linkedinBtn: 'LinkedIn',
      greeting: 'Hola, soy Abhimanyu',
      introHtml:
        '<strong>Me</strong> especializo en diseñar aplicaciones de alto rendimiento con <strong>Java, Spring Boot, Kafka</strong> y <strong>Microservicios</strong>. Me <strong>encanta</strong> explorar <strong>nuevas tecnologías</strong> para ofrecer soluciones de impacto. ¡<strong>Conectemos</strong> y <strong>exploremos</strong> cómo puedo contribuir al <strong>éxito</strong> de tu equipo!',
      resume: 'Currículum',
      privacyLegal: 'Privacidad y Legal',
      email: 'Correo',
      github: 'GitHub',
      x: 'X (Twitter)',
      youtube: 'YouTube',
      emailCopied: '¡Correo copiado al portapapeles!',
    },
    experience: {
      approachLabel: 'Mi Enfoque',
      approaches: [
        {
          title: 'Planificar Primero',
          desc: 'Creo en una planificación y diseño exhaustivos antes de programar. Comprender los requisitos y trazar soluciones lleva a mejores resultados.',
        },
        {
          title: 'Trabajar Juntos',
          desc: 'La colaboración y el trabajo en equipo son la base del buen software. Valoro la comunicación abierta y el conocimiento compartido.',
        },
        {
          title: 'Soluciones Híbridas',
          desc: 'Creo soluciones versátiles que funcionan en múltiples plataformas y entornos: sistemas adaptables que operan en cualquier lugar y momento.',
        },
      ],
      experienceLabel: 'Mi Experiencia',
      experiences: {
        'cognizant-sde': {
          role: 'Software Development Engineer',
          company: 'Cognizant (Travelers Insurance)',
          period: 'Julio 2024 – Presente',
          description:
            'Ingeniería y contenerización de microservicios Java y Spring Boot con Docker y Apache Kafka para flujos basados en eventos, mejorando la eficiencia de migración en un 30 % con <0,1 % de defectos. Automatización de pipelines en Jira, despliegues de artefactos y pruebas de API con Python y PowerShell, reduciendo el esfuerzo manual en un 40 %. Estandarización de validaciones CI/CD en UAT y producción con análisis de causa raíz (RCA).',
        },
        'cognizant-da': {
          role: 'Practicante de Análisis de Datos',
          company: 'Cognizant',
          period: 'Enero 2024 – Junio 2024',
          description:
            'Desarrollo de flujos ETL automatizados y optimización de modelos analíticos SQL para transformar datos sin procesar en informes accionables. Diseño de paneles ejecutivos interactivos con Power BI y Tableau para seguimiento en tiempo real.',
        },
      },
      skillsLabel: 'Mis Habilidades',
      skillCategories: {
        frontend: 'Frontend',
        backend: 'Backend',
        tools: 'Herramientas',
      },
    },
    projects: {
      sectionLabel: 'Mi Trabajo',
      public: 'Público',
      private: 'Privado',
      live: 'En vivo →',
      download: 'Descargar →',
      github: 'GitHub →',
      privateGithub: 'GitHub privado →',
      privateGithubStatic: 'GitHub privado',
      moreTitle: 'Ver más proyectos míos',
      moreSubtitle: 'Explora repositorios, utilidades open-source y experimentos en GitHub',
      moreAction: 'Explorar en GitHub',
      items: {
        AxeDrobe: [
          'Sistema full-stack de gestión de pedidos e-commerce con módulos independientes para usuarios, productos, compras, inventario y notificaciones.',
          'APIs rápidas con Java, Spring Boot, TypeScript, MySQL, JPA-Hibernate, autenticación JWT, OAuth, eventos Kafka, Docker y documentación API.',
          'Frontend en React integrado para navegación de catálogo, compras, actualización de inventario y comunicación entre microservicios.',
        ],
        'Brownie Water Tracker': [
          'Rastreador de hidratación multiplataforma con el capibara Brownie, metas diarias personalizadas, registro rápido, historial, rachas, recordatorios y soporte ml/oz.',
          'Seis mascotas animadas, respaldo opcional en Supabase y compras premium de Google Play mediante RevenueCat.',
        ],
        AxePower: [
          'Aplicación de escritorio para Windows que optimiza automáticamente los planes de energía según el estado del cargador con modos Eco, Smart y Beast.',
          'Desarrollada con C#, WPF y .NET 8 en interfaz Fluent Dark, arquitectura MVVM estricta y modificaciones seguras de powercfg.',
        ],
        EatOne: [
          'Tienda full-stack de snacks lista para producción con descubrimiento de productos, cuentas, favoritos, carrito persistente, direcciones guardadas y pago validado en servidor.',
          'Panel protegido para gestión de catálogo, inventario, pedidos, suscriptores y ventas usando Express API, Supabase PostgreSQL, Vercel Functions y Razorpay.',
        ],
        SmoothCam: [
          'Cámara virtual de Windows en tiempo real que mejora la webcam hasta 60 FPS y 4K mediante generación de fotogramas y escalado por GPU.',
          'Desarrollada con C++, controlador DirectShow, OpenCV/DirectML, desenfoque de fondo, mejora en poca luz, reducción de ruido y encuadre automático.',
        ],
        SyncNotes: [
          'Extensión ligera de Chrome y aplicación web móvil complementaria para notas adhesivas instantáneas y vista previa de documentos sincronizada.',
          'Interfaz flotante sin latencia, autoguardado persistente, sincronización en tiempo real con PeerJS y soporte multiformato.',
        ],
        AuraTube: [
          'Aplicación full-stack de utilidades de vídeo con frontend en React y capa FastAPI para flujos de vídeos y listas de YouTube.',
          'Integración de yt-dlp, FFmpeg, APIs de Google y Server-Sent Events para procesamiento de vídeo, progreso en vivo y subida a Google Drive.',
        ],
        HouseHelp_dgp: [
          'Plataforma web mobile-first sin latencia que conecta hogares en Durgapur con personal doméstico verificado (cocineros, limpieza, niñeras, cuidado de mayores).',
          'Motor de precios dinámicos en tiempo real, reserva rápida y envío instantáneo por WhatsApp.',
        ],
      },
    },
    footer: {
      subtitle: 'Construyendo sistemas escalables y soluciones digitales',
      copyright: '© 2026 Abhimanyu Vishwakarma. Todos los derechos reservados.',
      legalNotice: 'Aviso Legal',
      privacyPolicy: 'Privacidad',
      madeIn: 'Hecho en Bengaluru, India 🇮🇳',
    },
    legal: {
      title: 'Privacidad y Aviso Legal',
      understood: 'Entendido',
      termsTitle: 'Aviso Legal y Términos',
      copyrightBold: 'Copyright © 2026 Abhimanyu Vishwakarma.',
      copyrightText: 'Todos los derechos reservados.',
      ipBold: 'Propiedad Intelectual del Portafolio:',
      ipText:
        'Todo el código original, diseños de interfaz, prototipos interactivos y conceptos arquitectónicos creados en este portafolio son propiedad intelectual de Abhimanyu Vishwakarma salvo que se indique lo contrario.',
      demoBold: 'Uso de Demos de Proyectos Externos:',
      demoText:
        'Los nombres de empresas, marcas tecnológicas y logotipos de terceros (como Java, Spring Boot, Apache Kafka, React, Docker y AWS) pertenecen a sus respectivos propietarios y demuestran experiencia técnica.',
      privacyTitle: 'Política de Privacidad',
      cookiesBold: 'Cero Cookies de Rastreo:',
      cookiesText:
        'Este sitio web prioriza la privacidad. No se cargan ni ejecutan cookies de rastreo de terceros, huellas digitales ni scripts publicitarios.',
      storageBold: 'Almacenamiento Solo Local:',
      storageText:
        'Tus preferencias visuales y de idioma se guardan únicamente en tu dispositivo mediante localStorage estándar. Ningún dato sale de tu navegador.',
      commBold: 'Comunicación Directa Voluntaria:',
      commText:
        'Si me contactas directamente por correo o perfiles profesionales, tu dirección y mensaje se mantienen estrictamente confidenciales y solo se usan para responderte.',
      linksBold: 'Aviso de Enlaces Externos:',
      linksText:
        'Los enlaces salientes conectan con plataformas externas (GitHub, LinkedIn y despliegues en vivo) sujetas a sus propias políticas de privacidad.',
    },
    contactPage: {
      title: 'Contacto',
      letsConnect: 'Conectemos',
      reachOut: '¡No dudes en escribirme para colaborar o simplemente saludar!',
      emailBtn: 'Correo',
      linkedinBtn: 'LinkedIn',
      nameLabel: 'Nombre',
      namePlaceholder: 'Tu nombre',
      emailLabel: 'Correo',
      emailPlaceholder: 'Tu correo',
      subjectLabel: 'Asunto',
      subjectPlaceholder: 'Asunto',
      messageLabel: 'Mensaje',
      messagePlaceholder: 'Tu mensaje',
      consentPrefix: 'Acepto que mis datos sean procesados para responder a mi solicitud, según la ',
      privacyPolicyLink: 'política de privacidad',
      rateLimitWait: 'Por favor espera {time} antes de enviar otro mensaje.',
      sending: 'Enviando...',
      sendBtn: 'Enviar Mensaje',
      successMsg: '✓ ¡Gracias! Tu mensaje ha sido enviado con éxito.',
      errorMsg: '✕ Ocurrió un error al enviar. Escribe directamente a {email}.',
      rateLimitMsg: '⚠ Límite alcanzado. Espera antes de enviar otro mensaje.',
    },
    arcade: {
      hubBadge: '🕹️ Centro de Juegos Arcade',
      selectTitle: 'Selecciona un Juego',
      selectSubtitle: 'Elige un minijuego arcade para lanzarlo en la arena interactiva.',
      ballTitle: 'Ball Striker Challenge',
      ballDesc:
        'Juego de disparos basado en física. Lanza el balón, acierta en la portería o aro superior y cambia de diseño.',
      launchGame: 'Iniciar Juego 🎯',
      livePlayable: 'Jugable en vivo',
      f1Title: 'F1 Speed Sprint',
      f1Desc:
        'Carreras arcade Gran Premio en 3D. Compite contra 7 rivales IA, toma curvas, activa DRS Nitro y consigue el P1.',
      launchF1: 'Iniciar F1 Sprint 🏎️',
      jetTitle: 'Sky Strike: Fighter Jet',
      jetDesc:
        'Shooter de combate aéreo supersónico. Enfrenta escuadrones enemigos, esquiva ráfagas, mejora armas y derrota jefes.',
      launchJet: 'Iniciar Sky Strike ✈️',
      backToPortfolio: 'Volver al Portafolio',
      selectGameBtn: '🕹️ Elegir Juego',
      arcadeZone: 'Zona Arcade',
      pageTitle: 'Arcade y Minijuegos',
      pageSubtitle:
        'Juegos interactivos directamente en el navegador. Tira hacia atrás y suelta para anotar en la portería superior, ¡o elige otro juego arriba!',
    },
  },

  JA: {
    nav: {
      about: '私について',
      experience: '経歴',
      projects: 'プロジェクト',
      arcade: 'アーケード',
      contact: 'お問い合わせ',
    },
    mobile: {
      darkMode: 'ダークモード',
      lightMode: 'ライトモード',
      privacyLegal: 'プライバシーと法的通知',
      copyright: '© 2026 Abhimanyu Vishwakarma. All rights reserved.',
    },
    contact: {
      sectionLabel: '私について',
      verified: '認証済み',
      linkedinPremium: 'LinkedIn プレミアム',
      role: 'ソフトウェア開発エンジニア',
      location: 'インド・カルナータカ州ベンガルール',
      contactLink: 'お問い合わせ',
      followers: 'フォロワー',
      connections: 'つながり',
      linkedinBtn: 'LinkedIn',
      greeting: 'こんにちは、アビマニュです',
      introHtml:
        '<strong>Java、Spring Boot、Kafka、マイクロサービス</strong>を用いた高パフォーマンスなアプリケーション設計を専門としています。<strong>新しい技術</strong>を探求し、価値あるソリューションを届けることが<strong>大好き</strong>です。ぜひ<strong>つながり</strong>、チームの<strong>成功</strong>にどう貢献できるか<strong>話し合いましょう</strong>！',
      resume: '履歴書',
      privacyLegal: 'プライバシーと法的通知',
      email: 'メール',
      github: 'GitHub',
      x: 'X (Twitter)',
      youtube: 'YouTube',
      emailCopied: 'メールアドレスをコピーしました！',
    },
    experience: {
      approachLabel: '私のアプローチ',
      approaches: [
        {
          title: '計画を第一に',
          desc: 'コーディングの前に徹底的な計画と設計を行うことを重視しています。要件を理解し解決策を描くことで、より良い成果が生まれます。',
        },
        {
          title: 'チームでの協働',
          desc: 'コラボレーションとチームワークは優れたソフトウェアの核です。オープンな対話と知識共有を通じて共通の目標を達成します。',
        },
        {
          title: 'ハイブリッドな解決策',
          desc: 'プラットフォームや環境を問わず動作する柔軟なソリューションを構築し、いつでもどこでも機能する適応型システムを作ります。',
        },
      ],
      experienceLabel: '職務経歴',
      experiences: {
        'cognizant-sde': {
          role: 'ソフトウェア開発エンジニア',
          company: 'Cognizant (Travelers Insurance)',
          period: '2024年7月 – 現在',
          description:
            'DockerとApache Kafkaを用いたイベント駆動のエンタープライズJava & Spring Bootマイクロサービスを設計・コンテナ化し、欠陥率0.1%未満で移行効率を30%向上。PythonとPowerShellでJiraパイプライン、デプロイ、APIテストを自動化し、手作業を40%削減。UATおよび本番環境でのCI/CDリリース検証を標準化し、RCAを主導。',
        },
        'cognizant-da': {
          role: 'データアナリスト インターン',
          company: 'Cognizant',
          period: '2024年1月 – 2024年6月',
          description:
            '自動化されたETLワークフローを構築し、SQL分析モデルを最適化して生データを実用的なレポートへ変換。Power BIとTableauを用いたインタラクティブな経営ダッシュボードを設計・公開。',
        },
      },
      skillsLabel: 'スキル',
      skillCategories: {
        frontend: 'フロントエンド',
        backend: 'バックエンド',
        tools: 'ツール',
      },
    },
    projects: {
      sectionLabel: '制作実績',
      public: '公開',
      private: '非公開',
      live: 'ライブ →',
      download: 'ダウンロード →',
      github: 'GitHub →',
      privateGithub: '非公開 GitHub →',
      privateGithubStatic: '非公開 GitHub',
      moreTitle: '他のプロジェクトを見る',
      moreSubtitle: 'GitHubでリポジトリやオープンソースツール、実験作をチェック',
      moreAction: 'GitHubで見る',
      items: {
        AxeDrobe: [
          'ユーザー・商品・購入・在庫・通知の各モジュールを独立させたフルスタックEC注文管理システムを構築。',
          'Java、Spring Boot、TypeScript、MySQL、JPA-Hibernate、JWT認証、OAuth、Kafkaイベント、Docker、APIドキュメントで高速なAPIを実装。',
          '商品閲覧、決済、在庫更新、マイクロサービス間連携を支えるReactフロントエンドを統合。',
        ],
        'Brownie Water Tracker': [
          'カピバラのBrownieと一緒に水分補給を記録できるクロスプラットフォームアプリ。目標設定、履歴、連続記録、リマインダー、ml/oz対応を実装。',
          '6種類のアニメーションキャラクター、任意のSupabaseクラウドバックアップ、RevenueCatによるGoogle Playプレミアム課金に対応。',
        ],
        AxePower: [
          '充電器の接続状態に応じてノートPCの電源プランを自動最適化するWindowsアプリ（Eco / Smart / Beastモード搭載）。',
          'C#、WPF、.NET 8とFluent Dark UIで開発し、厳格なMVVM構成と安全なpowercfg制御を実装。',
        ],
        EatOne: [
          'レスポンシブな商品検索、アカウント、お気に入り、永続カート、住所保存、注文履歴、サーバー検証済みチェックアウトを備えた本番対応スナックECサイトを構築。',
          'Express API、Supabase PostgreSQL、Vercel Functions、Razorpay対応決済を用い、カタログ・在庫・注文・購読者・売上管理用の保護されたオーナーダッシュボードを開発。',
        ],
        SmoothCam: [
          '動き推定フレーム生成とGPUアップスケーラーにより、Webカメラ映像を最大60FPS・4Kへリアルタイム高画質化するWindows仮想カメラアプリを構築。',
          'C++、DirectShowドライバ、OpenCV/DirectML処理、背景ぼかし、暗所補正、ノイズ低減、スマート自動フレーミングを実装。',
        ],
        SyncNotes: [
          'デバイス間で即座に付箋メモとドキュメントプレビューを同期できる軽量Chrome拡張機能＆モバイルWebコンパニオンアプリを開発。',
          '低遅延のドラッグ可能なフローティングUI、自動保存、PeerJSによるリアルタイム同期、複数形式のプレビューに対応。',
        ],
        AuraTube: [
          'ReactフロントエンドとFastAPIレイヤーを用いたYouTube動画・プレイリスト処理用のフルスタック動画ユーティリティを構築。',
          'yt-dlp、FFmpeg、Google API、Server-Sent Eventsを統合し、リアルタイム進捗表示とGoogleドライブアップロードを実現。',
        ],
        HouseHelp_dgp: [
          'ドゥルガープルの家庭と身元確認済みの家事代行（料理、掃除、ベビーシッター、高齢者ケア）をつなぐモバイルファーストWebプラットフォームを構築。',
          '地域の生活指数に基づくリアルタイム動的料金計算、クイックマッチ予約、即時WhatsApp送信を実装。',
        ],
      },
    },
    footer: {
      subtitle: 'スケーラブルなシステムとデジタルソリューションを構築',
      copyright: '© 2026 Abhimanyu Vishwakarma. All rights reserved.',
      legalNotice: '法的通知',
      privacyPolicy: 'プライバシーポリシー',
      madeIn: 'インド・ベンガルール製 🇮🇳',
    },
    legal: {
      title: 'プライバシーと法的通知',
      understood: '了解',
      termsTitle: '法的通知と利用規約',
      copyrightBold: 'Copyright © 2026 Abhimanyu Vishwakarma.',
      copyrightText: 'All rights reserved.',
      ipBold: 'ポートフォリオの知的財産権:',
      ipText:
        '明示的な記載がない限り、本ポートフォリオ上のオリジナルコード、UIデザイン、インタラクティブプロトタイプ、設計思想はすべてAbhimanyu Vishwakarmaに帰属します。',
      demoBold: '外部プロジェクトデモの使用について:',
      demoText:
        '第三者の企業名、技術商標、プラットフォームロゴ（Java、Spring Boot、Apache Kafka、React、Docker、AWSなど）は各所有者に帰属し、技術経験の提示のみを目的としています。',
      privacyTitle: 'プライバシーポリシー',
      cookiesBold: 'トラッキングCookie不使用:',
      cookiesText:
        '本サイトはプライバシー最優先で運用されており、第三者のトラッキングCookie、フィンガープリンティング、広告解析スクリプトは一切読み込みません。',
      storageBold: 'ローカル保存のみ:',
      storageText:
        'テーマや言語の設定は標準のlocalStorageを通じてお使いの端末内にのみ保存され、外部へ送信されることはありません。',
      commBold: '任意の直接連絡:',
      commText:
        'メール等で直接ご連絡いただいた場合、アドレスや内容は厳重に管理し、ご返信以外の目的で使用・販売・共有することはありません。',
      linksBold: '外部リンクに関する免責事項:',
      linksText:
        '外部リンク（GitHub、LinkedIn、ライブデモ等）へ移動した後は、各外部サービスの利用規約およびプライバシーポリシーが適用されます。',
    },
    contactPage: {
      title: 'お問い合わせ',
      letsConnect: 'つながりましょう',
      reachOut: 'コラボレーションのご相談やちょっとしたご挨拶など、お気軽にご連絡ください！',
      emailBtn: 'メール',
      linkedinBtn: 'LinkedIn',
      nameLabel: 'お名前',
      namePlaceholder: 'お名前を入力',
      emailLabel: 'メールアドレス',
      emailPlaceholder: 'メールアドレスを入力',
      subjectLabel: '件名',
      subjectPlaceholder: '件名',
      messageLabel: 'メッセージ',
      messagePlaceholder: 'メッセージを入力',
      consentPrefix: 'お問い合わせへの回答のために情報が処理されることに同意します — ',
      privacyPolicyLink: 'プライバシーポリシー',
      rateLimitWait: '次のメッセージを送信するまで {time} お待ちください。',
      sending: '送信中...',
      sendBtn: 'メッセージを送信',
      successMsg: '✓ ありがとうございます！メッセージは正常に送信されました。',
      errorMsg: '✕ 送信中にエラーが発生しました。{email} まで直接ご連絡ください。',
      rateLimitMsg: '⚠ 送信制限に達しました。しばらくしてから再度お試しください。',
    },
    arcade: {
      hubBadge: '🕹️ アーケードゲームハブ',
      selectTitle: 'プレイするゲームを選択',
      selectSubtitle: '下のインタラクティブアリーナで起動するミニゲームを選んでください。',
      ballTitle: 'Ball Striker Challenge',
      ballDesc:
        '物理演算シューティングゲーム。ボールを引っ張って放し、上のゴールやリングを狙ってスキンも切り替えよう！',
      launchGame: 'ゲームを起動 🎯',
      livePlayable: 'プレイ可能',
      f1Title: 'F1 Speed Sprint',
      f1Desc:
        '3Dグランプリ・アーケードレース。7台のAIライバルと競い、コーナーを攻めてDRSニトロで1位を目指せ！',
      launchF1: 'F1 Sprintを起動 🏎️',
      jetTitle: 'Sky Strike: Fighter Jet',
      jetDesc:
        '超音速空中戦シューティング。敵編隊と戦い、弾幕を回避して武器を強化しボスを撃破しよう！',
      launchJet: 'Sky Strikeを起動 ✈️',
      backToPortfolio: 'ポートフォリオに戻る',
      selectGameBtn: '🕹️ ゲーム選択',
      arcadeZone: 'アーケードゾーン',
      pageTitle: 'アーケード＆ミニゲーム',
      pageSubtitle:
        'ブラウザ上で遊べるインタラクティブゲーム。引っ張って離して上のゴールへシュートするか、上から別のゲームを選べます！',
    },
  },
};
