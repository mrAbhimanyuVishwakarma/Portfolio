import { useRef, useState } from 'react';
import { FaGithub, FaGooglePlay } from 'react-icons/fa';
import { LuDownload, LuGlobe, LuTerminal } from 'react-icons/lu';
import { useLanguage } from '../context/LanguageContext';

const ProjectCarousel = ({ images, title, link }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const scrollRef = useRef(null);

  const handleScroll = (e) => {
    const scrollLeft = e.target.scrollLeft;
    const width = e.target.clientWidth;
    if (width > 0) {
      const newIndex = Math.round(scrollLeft / width);
      setActiveIndex(newIndex);
    }
  };

  const scrollTo = (index) => {
    if (scrollRef.current) {
      const width = scrollRef.current.clientWidth;
      scrollRef.current.scrollTo({ left: width * index, behavior: 'smooth' });
    }
  };

  return (
    <div className="project-carousel" style={{ position: 'relative', width: '100%', height: '100%', overflow: 'hidden', borderRadius: 'inherit' }}>
      <div
        className="carousel-track"
        ref={scrollRef}
        onScroll={handleScroll}
        style={{ display: 'flex', width: '100%', height: '100%', overflowX: 'auto', scrollSnapType: 'x mandatory', scrollbarWidth: 'none', WebkitOverflowScrolling: 'touch' }}
      >
        {images.map((img, idx) => (
          <a
            key={idx}
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            className="carousel-slide"
            style={{ flex: '0 0 100%', width: '100%', height: '100%', scrollSnapAlign: 'start', display: 'block', position: 'relative' }}
          >
            <img src={img} alt={`${title} screenshot ${idx + 1}`} width="600" height="340" loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </a>
        ))}
      </div>
      {images.length > 1 && (
        <div className="carousel-dots" style={{ position: 'absolute', bottom: '12px', left: '50%', transform: 'translateX(-50%)', display: 'flex', gap: '8px', zIndex: 10 }}>
          {images.map((_, idx) => (
            <button
              key={idx}
              className={`carousel-dot ${activeIndex === idx ? 'active' : ''}`}
              onClick={(e) => { e.preventDefault(); e.stopPropagation(); scrollTo(idx); }}
              aria-label={`View image ${idx + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  );
};
const allProjectImages = import.meta.glob('/public/My Work/*/*.{png,jpg,jpeg,webp,gif,svg}');

const getProjectImages = (folderName) => {
  const images = Object.keys(allProjectImages)
    .filter(path => path.toLowerCase().includes(`/public/my work/${folderName.toLowerCase()}/`))
    .map(path => path.replace('/public', ''));

  // Sort alphabetically so dark/light orders remain consistent
  return images.sort();
};

const ALL_TAB_ORDER = [
  'EatOne',
  'AxeDrobe',
  'Brownie Water Tracker',
  'AxePower',
  'TCO Automation',
  'Release Automation',
  'SyncNotes',
  'SmoothCam',
  'BRM Forms Automation Tool',
  'HouseHelp_dgp',
  'AuraTube',
];

const Projects = ({ initialCategory = 'all' }) => {
  const { t } = useLanguage();
  const translatedItems = t('projects.items');
  const [activeCategory, setActiveCategory] = useState(initialCategory);
  const [repos] = useState([
    {
      title: "TCO Automation",
      category: "professional",
      period: "Jun 2026 – Aug 2026",
      company: "Cognizant",
      travelers: true,
      desc: [
        "Built a PowerShell-based automation tool to streamline production verification testing workflows across multiple environments by reading workbook-driven test inputs, routing requests, caching reusable artifacts, comparing responses, and generating structured output for analysis and reporting.",
        "Designed a desktop UI for test execution and integrated modules for configuration management, payload inspection, artifact generation, logging, and mail draft preparation for production releases, saving 55% work time overall."
      ],
      url: null,
      liveUrl: null,
      tech: ["PowerShell", "Python", "Desktop UI", "API Testing"],
      images: []
    },
    {
      title: "BRM Forms Automation Tool",
      category: "professional",
      period: "Feb 2026 – May 2026",
      company: "Cognizant",
      travelers: true,
      desc: [
        "Built a Python-based internal automation tool for BRM workflows that analyzes JIRA boards, suggests code, and generates test plans, XML requests, and validation artifacts from business requirements.",
        "Improved traceability, reduced manual test preparation, and centralized positive, negative, and boundary scenario coverage through a reusable PowerShell-driven workflow, saving 35–40% work time overall."
      ],
      url: null,
      liveUrl: null,
      tech: ["Python", "Java", "PowerShell", "JIRA", "XML"],
      images: []
    },
    {
      title: "Release Automation",
      category: "professional",
      period: "Jan 2026 – Mar 2026",
      company: "Cognizant",
      travelers: true,
      desc: [
        "Built a PowerShell and Python-based release automation toolkit to streamline IBM ODM rule deployment workflows, branch comparison, deployment validation, and troubleshooting across Decision Center and RES environments.",
        "Reduced manual release effort by automating packaging, publish checks, deployment verification, and failure diagnostics."
      ],
      url: null,
      liveUrl: null,
      tech: ["PowerShell", "Python", "IBM ODM", "CI/CD"],
      images: []
    },
    {
      title: "AxeDrobe",
      category: "personal",
      period: "Feb 2026 – Mar 2026",
      sold: true,
      desc: [
        "Built full-stack e-commerce order management system with independent user, product, purchase, inventory, notification modules for end-to-end workflow execution.",
        "Implemented Fast APIs using Java, Spring Boot, Typescript, MySQL, JPA-Hibernate, JWT authentication, oauth login, Kafka event flow communicate, Docker setup, and API documentation.",
        "Integrated a React frontend with server-side to support product browsing, checkout placement, inventory updates, and scalable microservices communication."
      ],
      url: "https://github.com/mrAbhimanyuVishwakarma/E-Commerce-Order-Management-System",
      liveUrl: "https://axedrobe.mrabhimanyu.com/",
      tech: ["Java", "Spring Boot", "React", "Kafka", "MySQL", "Docker"],
      visibility: "Public",
      images: getProjectImages("axedrobe")
    },
    {
      title: "Brownie Water Tracker",
      category: "personal",
      period: "Nov 2026",
      playStore: true,
      desc: [
        "Built a playful cross-platform hydration tracker featuring Brownie the capybara, personalized daily goals, quick drink logging, progress history, streaks, reminders, and millilitre or fluid-ounce support.",
        "Developed an interactive mascot pool with six animated characters, optional Supabase cloud backup, and Google Play premium purchase support through RevenueCat."
      ],
      url: "https://github.com/mrAbhimanyuVishwakarma/Water-Tracker",
      liveUrl: "https://watertrackerbrownie.mrabhimanyu.com/",
      downloadUrl: "https://watertrackerbrownie.mrabhimanyu.com/download",
      tech: ["React Native", "Expo", "TypeScript", "Supabase", "RevenueCat"],
      visibility: "Public",
      images: getProjectImages("Brownie Water Tracker")
    },
    {
      title: "AxePower",
      category: "personal",
      period: "Jun 2026 – Aug 2026",
      openSource: true,
      desc: [
        "Built a modern Windows desktop application to automatically optimize laptop power plans based on charger connection status, featuring Eco, Smart, and Beast modes.",
        "Developed using C#, WPF, and .NET 8 with a premium Fluent Dark UI. Implemented strict MVVM architecture, background auto-switching, and safe powercfg modifications."
      ],
      url: "https://github.com/mrAbhimanyuVishwakarma/AxePower_Download.git",
      liveUrl: "https://axepower.mrabhimanyu.com/",
      downloadUrl: "https://github.com/mrAbhimanyuVishwakarma/AxePower_Download/releases",
      tech: ["C#", ".NET 8", "WPF", "MVVM"],
      visibility: "Public",
      images: getProjectImages("axepower")
    },
    {
      title: "EatOne",
      category: "personal",
      period: "Dec 2026",
      sold: true,
      desc: [
        "Built a production-ready full-stack snack storefront with responsive product discovery, customer accounts, wishlists, persistent shopping bags, saved addresses, order history, and server-validated checkout flows.",
        "Engineered a protected owner dashboard for catalog, inventory, order, subscriber, and sales-insight management using an Express API, Supabase PostgreSQL, Vercel Functions, and Razorpay-ready payments."
      ],
      url: "https://github.com/mrAbhimanyuVishwakarma/Eatone1",
      liveUrl: "https://eatone.store/",
      tech: ["React", "Vite", "Express", "Supabase", "PostgreSQL", "Vercel"],
      visibility: "Public",
      images: getProjectImages("eatone")
    },
    {
      title: "SmoothCam",
      category: "personal",
      period: "Sep 2026",
      openSource: true,
      desc: [
        "Built a real-time Windows virtual camera app that enhances webcam feeds up to 60 FPS and 4K resolution using motion-estimated frame generation and GPU upscalers.",
        "Engineered with C++, DirectShow virtual camera driver, OpenCV/DirectML processing, background segmentation blur, low-light boost, noise reduction, and smart auto-framing."
      ],
      url: "https://github.com/mrAbhimanyuVishwakarma/SmoothCam.git",
      liveUrl: "https://smoothcam.mrabhimanyu.com/",
      downloadUrl: "https://github.com/mrAbhimanyuVishwakarma/SmoothCam/releases",
      tech: ["C++", "DirectShow", "DirectML", "OpenCV", "DirectX 11"],
      visibility: "Public",
      images: getProjectImages("smoothcam")
    },
    {
      title: "SyncNotes",
      category: "personal",
      period: "Mar 2026",
      openSource: true,
      desc: [
        "Developed a lightweight Chrome browser extension and mobile companion web application for instant sticky notes and synchronized document previews across devices.",
        "Implemented zero-latency draggable floating UI, autosaving state persistence, PeerJS-powered real-time synchronization, and multi-format document preview support."
      ],
      url: "https://github.com/mrAbhimanyuVishwakarma/syncnotes-mobilehost",
      downloadUrl: "https://github.com/mrAbhimanyuVishwakarma/syncnotes-mobilehost/releases",
      liveUrl: null,
      tech: ["JavaScript", "Chrome Extension API", "HTML5", "CSS", "PeerJS"],
      visibility: "Public",
      images: getProjectImages("syncnotes")
    },
    {
      title: "AuraTube",
      category: "personal",
      period: "Aug 2025 – Sep 2025",
      hidden: true,
      desc: [
        "Built a full-stack video utility application using React front-end development and FastAPI layer for YouTube video and playlist workflow execution. Designed applications for handling video requests, handling status updates, file operations, and smooth frontend-backend communication.",
        "Integrated yt-dlp, FFmpeg, Google APIs, and Server-Sent Events to improve video processing, real-time progress tracking, and Google Drive upload."
      ],
      url: "https://github.com/mrAbhimanyuVishwakarma/AuraTube",
      liveUrl: null,
      tech: ["Python", "FastAPI", "JavaScript", "Docker", "OAuth 2.0", "React"],
      visibility: "Public",
      images: getProjectImages("auratube")
    },
    {
      title: "HouseHelp_dgp",
      category: "personal",
      period: "Nov 2025",
      desc: [
        "Engineered a zero-latency, mobile-first web platform connecting households with background-verified domestic help (cooks, housemaids, babysitters, elderly caretakers) in Durgapur.",
        "Implemented a real-time dynamic pricing calculation engine based on municipal living indices, quick-match booking funnels, and instant WhatsApp booking dispatch."
      ],
      url: "https://github.com/mrAbhimanyuVishwakarma/Househelp.git",
      liveUrl: "https://househelp.mrabhimanyu.com/",
      tech: ["JavaScript", "HTML5", "CSS", "Vercel"],
      visibility: "Public",
      images: getProjectImages("househelp_dgp")
    }
  ]);

  const categories = [
    { id: 'all', label: t('projects.filterAll') },
    { id: 'professional', label: t('projects.filterProfessional') },
    { id: 'personal', label: t('projects.filterPersonal') },
  ];

  const filteredRepos = repos
    .filter(
      (repo) => !repo.hidden && (activeCategory === 'all' || repo.category === activeCategory)
    )
    .sort((a, b) => {
      if (activeCategory !== 'all') return 0;
      const idxA = ALL_TAB_ORDER.indexOf(a.title);
      const idxB = ALL_TAB_ORDER.indexOf(b.title);
      return (idxA === -1 ? 999 : idxA) - (idxB === -1 ? 999 : idxB);
    });

  return (
    <section className="section is-visible projects-page-section" id="work">
      <div className="projects-page-header">
        <p className="section-label">{t('projects.sectionLabel')}</p>
        <div className="projects-filter-bar" role="tablist" aria-label="Project catalog filter">
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={activeCategory === cat.id}
              className={`projects-filter-tab ${activeCategory === cat.id ? 'active' : ''}`}
              onClick={() => setActiveCategory(cat.id)}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      <div className="projects-grid">
        {filteredRepos.length === 0 ? (
          <div className="projects-empty-state">
            <p>{t('projects.emptyCategory')}</p>
          </div>
        ) : (
          filteredRepos.map((repo, idx) => (
          <div
            key={idx}
            className={`project-card ${!repo.url ? 'private-card' : ''}`}
          >
            <div className="project-image-container">
              {repo.images && repo.images.length > 0 ? (
                <ProjectCarousel images={repo.images} title={repo.title} link={repo.liveUrl || repo.url} />
              ) : (
                <div className="project-enterprise-banner">
                  <div className="project-enterprise-icon">
                    <LuTerminal size={26} aria-hidden="true" />
                  </div>
                  <span className="project-enterprise-company">
                    <img
                      src="/travelers-umbrella.svg"
                      alt=""
                      className="project-enterprise-client-logo"
                      width="16"
                      height="16"
                      aria-hidden="true"
                    />
                    <span>Travelers Insurance, {repo.company || 'Cognizant'}</span>
                  </span>
                </div>
              )}
            </div>
            <div className="project-content">
              <div className="project-header" style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '4px', marginBottom: '16px' }}>
                <div className="project-title-row">
                  <p className="project-title" style={{ margin: 0 }}>{repo.title}</p>
                  {repo.travelers && (
                    <span className="project-travelers-badge">
                      <img src="/travelers-umbrella.svg" alt="" width="12" height="12" aria-hidden="true" />
                      <span>Travelers</span>
                    </span>
                  )}
                  {repo.sold && <span className="project-sold-badge">{t('projects.sold')}</span>}
                  {repo.playStore && (
                    <span className="project-playstore-badge">
                      <FaGooglePlay size={11} aria-hidden="true" />
                      <span>{t('projects.playStore')}</span>
                    </span>
                  )}
                  {repo.openSource && (
                    <span className="project-opensource-badge">{t('projects.openSource')}</span>
                  )}
                </div>
                {repo.period && <p className="project-period">{repo.period}</p>}
              </div>
              <ul className="project-desc" style={{ listStyleType: 'disc', paddingLeft: '20px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {(translatedItems?.[repo.title] || repo.desc).map((point, i) => (
                  <li key={i}>{point}</li>
                ))}
              </ul>
              <div className="project-tech">
                {repo.tech.map((t, i) => <span key={i}>{t}</span>)}
              </div>
              <div className="project-links-row">
                {repo.url && (
                  <a href={repo.url} target="_blank" rel="noopener noreferrer" className="project-link-item">
                    <FaGithub size={15} aria-hidden="true" />
                    <span>GitHub</span>
                  </a>
                )}
                {repo.liveUrl && (
                  <a href={repo.liveUrl} target="_blank" rel="noopener noreferrer" className="project-link-item">
                    <LuGlobe size={15} aria-hidden="true" />
                    <span>Website</span>
                  </a>
                )}
                {repo.downloadUrl && (
                  <a href={repo.downloadUrl} target="_blank" rel="noopener noreferrer" className="project-link-item">
                    <LuDownload size={15} aria-hidden="true" />
                    <span>Download</span>
                  </a>
                )}
              </div>
            </div>
          </div>
          ))
        )}
        <a
          href="https://github.com/mrAbhimanyuVishwakarma?tab=repositories"
          target="_blank"
          rel="noopener noreferrer"
          className="more-projects-bar"
        >
          <div className="more-projects-left">
            <div className="more-projects-icon">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
              </svg>
            </div>
            <div className="more-projects-text-group">
              <span className="more-projects-title">{t('projects.moreTitle')}</span>
              <span className="more-projects-subtitle">{t('projects.moreSubtitle')}</span>
            </div>
          </div>
          <div className="more-projects-action">
            <span>{t('projects.moreAction')}</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12"></line>
              <polyline points="12 5 19 12 12 19"></polyline>
            </svg>
          </div>
        </a>
      </div>
    </section>
  );
};

export default Projects;
