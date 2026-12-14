import { 
  FaJava, 
  FaPython, 
  FaDocker, 
  FaAws, 
  FaGitAlt, 
  FaDatabase, 
  FaFileExcel, 
  FaCode, 
  FaServer, 
  FaTools, 
  FaTerminal, 
  FaChartBar, 
  FaChartPie, 
  FaFigma, 
  FaNetworkWired,
  FaReact,
  FaJs,
  FaHtml5,
  FaCss3Alt
} from 'react-icons/fa';
import { 
  SiSpringboot, 
  SiApachekafka, 
  SiMysql, 
  SiPostgresql, 
  SiMongodb, 
  SiPostman, 
  SiSwagger,
  SiClaude,
  SiKotlin,
  SiAndroidstudio,
  SiDavinciresolve,
  SiBlender,
  SiIntellijidea
} from 'react-icons/si';
import { VscCode } from 'react-icons/vsc';
import { LuBriefcase } from 'react-icons/lu';
import { useLanguage } from '../context/LanguageContext';
import './Experience.css';

const approachesData = [
  {
    title: 'Planning First',
    desc: 'I believe in thorough planning and design before coding. Understanding requirements and mapping out solutions leads to better outcomes.',
    icon: FaFigma
  },
  {
    title: 'Working Together',
    desc: 'Collaboration and teamwork are at the heart of great software. I value open communication and shared knowledge to achieve common goals.',
    icon: FaGitAlt
  },
  {
    title: 'Hybrid Solutions',
    desc: 'I create versatile solutions that work across platforms and environments. Building adaptive systems that function anywhere, anytime.',
    icon: FaNetworkWired
  }
];

const TECH_ICONS = {
  'Java': FaJava,
  'Spring Boot': SiSpringboot,
  'Docker': FaDocker,
  'Kafka': SiApachekafka,
  'Python': FaPython,
  'REST APIs': FaServer,
  'AWS': FaAws,
  'MySQL': SiMysql,
  'PostgreSQL': SiPostgresql,
  'CI/CD': FaTools,
  'IBM ODM': FaTools,
  'Maven': FaTerminal,
  'PowerShell': FaTerminal,
  'Swagger': SiSwagger,
  'Postman': SiPostman,
  'Git': FaGitAlt,
  'SQL': FaDatabase,
  'Power BI': FaChartBar,
  'Alteryx': FaChartBar,
  'Tableau': FaChartPie,
  'Excel': FaFileExcel,
  'Software Architecture': FaNetworkWired,
};

const experiencesData = [
  {
    id: 'cognizant-sde',
    role: 'Platform Developer',
    company: 'Cognizant (Travelers Insurance)',
    period: 'Jul 2025 – Present · Engineer (Jul 2024 – Jun 2025)',
    accentColor: '#0066FF',
    description: 'Progressed from Engineer to Platform Developer supporting Travelers Insurance backend systems and business rule workflows. Built internal automation tools including TCO Automation, BRM Forms Automation Tool, and Release Automation to streamline multi-environment testing, JIRA-driven test generation, and IBM ODM deployments. Focused on scalable Java and Spring Boot microservices, event-driven Kafka workflows, clean API design, and reliable CI/CD releases while collaborating closely with cross-functional engineering and QA teams.',
    technologies: [
      'Java',
      'Spring Boot',
      'Kafka',
      'Python',
      'IBM ODM',
      'REST APIs',
      'CI/CD',
      'Software Architecture'
    ]
  },
  {
    id: 'cognizant-da',
    role: 'Data Analyst Intern',
    company: 'Cognizant',
    period: 'January 2024 – June 2024',
    accentColor: '#0066FF',
    description: 'Analyzed and transformed raw business data into actionable insights through interactive executive dashboards and automated ETL workflows. Utilized SQL, Python, Power BI, Tableau, Excel, and Alteryx to streamline reporting processes, monitor key operational metrics, and support faster data-driven decisions across stakeholder teams.',
    technologies: [
      'SQL',
      'Python',
      'Power BI',
      'Tableau',
      'Alteryx',
      'Excel'
    ]
  }
];

const skillCategoriesData = [
  {
    id: 'frontend',
    category: 'Frontend',
    skills: [
      { name: 'React', icon: FaReact },
      { name: 'JavaScript', icon: FaJs },
      { name: 'HTML', icon: FaHtml5 },
      { name: 'CSS', icon: FaCss3Alt },
      { name: 'Claude', icon: SiClaude }
    ]
  },
  {
    id: 'backend',
    category: 'Backend',
    skills: [
      { name: 'Java', icon: FaJava },
      { name: 'Python', icon: FaPython },
      { name: 'Kotlin', icon: SiKotlin },
      { name: 'Spring Boot', icon: SiSpringboot },
      { name: 'Microservices', icon: FaNetworkWired },
      { name: 'REST API', icon: FaServer },
      { name: 'Apache Kafka', icon: SiApachekafka },
      { name: 'MySQL', icon: SiMysql },
      { name: 'MongoDB', icon: SiMongodb },
      { name: 'PostgreSQL', icon: SiPostgresql },
      { name: 'Product Architecture', icon: FaCode }
    ]
  },
  {
    id: 'tools',
    category: 'Tools',
    skills: [
      { name: 'Git', icon: FaGitAlt },
      { name: 'Docker', icon: FaDocker },
      { name: 'PowerShell', icon: FaTerminal },
      { name: 'IBM ODM', icon: FaTools },
      { name: 'Figma', icon: FaFigma },
      { name: 'VS Code', icon: VscCode },
      { name: 'IntelliJ', icon: SiIntellijidea },
      { name: 'Android Studio', icon: SiAndroidstudio },
      { name: 'DaVinci Resolve', icon: SiDavinciresolve },
      { name: 'Blender', icon: SiBlender }
    ]
  }
];

const Experience = ({ onNavigate }) => {
  const { t } = useLanguage();
  const translatedApproaches = t('experience.approaches');
  const translatedExperiences = t('experience.experiences');
  const translatedSkillCats = t('experience.skillCategories');

  return (
    <section className="section">
      {/* 1. My Approach */}
      <div className="approach-section" id="approach">
        <p className="section-label">{t('experience.approachLabel')}</p>
        <div className="approach-grid">
          {approachesData.map((item, idx) => {
            const Icon = item.icon;
            const tr = translatedApproaches?.[idx] || item;
            return (
              <div key={idx} className="approach-card">
                <div className="approach-icon-wrap">
                  <Icon className="approach-icon" />
                </div>
                <h3 className="approach-title">{tr.title}</h3>
                <p className="approach-desc">{tr.desc}</p>
              </div>
            );
          })}
        </div>
      </div>

      <div className="divider" style={{ margin: '3.5rem 0' }}><hr /></div>

      {/* 2. My Experience */}
      <div id="experience" style={{ scrollMarginTop: '80px' }}>
        <p className="section-label">{t('experience.experienceLabel')}</p>

        {/* Vertical Timeline */}
        <div className="experience-timeline">
        {experiencesData.map((exp, idx) => {
          const trExp = translatedExperiences?.[exp.id] || exp;
          return (
          <div key={exp.id} className="timeline-entry" style={{ '--accent-color': exp.accentColor, '--anim-order': idx }}>
            {/* Node Indicator */}
            <div className="timeline-marker">
              <div className="timeline-node">
                <div className="node-pulse" />
              </div>
              {idx < experiencesData.length - 1 && <div className="timeline-trail" />}
            </div>

            {/* Timeline Card */}
            <div className="timeline-card">
              <div className="timeline-header">
                <div className="company-logo">
                  <img src="/cognizant-icon.svg" alt={`${trExp.company} logo`} className="company-logo-img" width="32" height="32" loading="lazy" />
                </div>
                <div className="timeline-header-text">
                  <h3 className="timeline-title">
                    {trExp.role}{' '}
                    {exp.id === 'cognizant-sde' ? (
                      <>
                        <span className="timeline-company" style={{ color: exp.accentColor }}>@ Cognizant</span>{' '}
                        <a
                          href="https://www.travelers.com/"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="timeline-client-link"
                          title="Travelers Insurance"
                        >
                          (<img
                            src="/travelers-umbrella.svg"
                            alt=""
                            className="timeline-client-logo"
                            width="16"
                            height="16"
                            aria-hidden="true"
                          />
                          <span>Travelers Insurance</span>)
                        </a>
                      </>
                    ) : (
                      <span className="timeline-company" style={{ color: exp.accentColor }}>@ {trExp.company}</span>
                    )}
                  </h3>
                  <div className="timeline-period">{trExp.period}</div>
                </div>
              </div>

              {/* Summary Description (matching reference portfolio) */}
              <p className="timeline-description">{trExp.description}</p>

              {/* Technologies Tags */}
              <div className="timeline-tech-tags">
                {exp.technologies.map((tech) => {
                  const IconComponent = TECH_ICONS[tech] || FaCode;
                  return (
                    <span key={tech} className="exp-tech-tag">
                      <IconComponent className="exp-tech-icon" />
                      <span>{tech}</span>
                    </span>
                  );
                })}
              </div>

              {exp.id === 'cognizant-sde' && onNavigate && (
                <button
                  type="button"
                  className="exp-projects-link"
                  onClick={() => onNavigate('projects', 'professional')}
                >
                  <LuBriefcase size={15} aria-hidden="true" />
                  <span>{t('experience.professionalProjectsCta').replace(/\s*→$/, '')}</span>
                </button>
              )}
            </div>
          </div>
          );
        })}
        </div>
      </div>

      <div className="divider" style={{ margin: '3.5rem 0' }}><hr /></div>

      {/* 3. Technologies & Skills (Clean 3-column layout without radio filter) */}
      <div className="skills-section-block">
        <p className="section-label">{t('experience.skillsLabel')}</p>

        {/* 3-Column Grid */}
        <div className="skills-grid-container">
          {skillCategoriesData.map((cat) => (
            <div key={cat.id} className="skill-category-card">
              <h4 className="skill-category-title">{translatedSkillCats?.[cat.id] || cat.category}</h4>
              <div className="skill-pills-wrap">
                {cat.skills.map((s) => {
                  const Icon = s.icon;
                  return (
                    <span key={s.name} className="skill-pill-badge">
                      <Icon className="skill-pill-icon" />
                      <span>{s.name}</span>
                    </span>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        <a
          href="#work"
          className="more-projects-bar"
          style={{ marginTop: '2rem' }}
          onClick={(e) => {
            e.preventDefault();
            if (onNavigate) onNavigate('projects');
          }}
        >
          <div className="more-projects-left">
            <div className="more-projects-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
              </svg>
            </div>
            <div className="more-projects-text-group">
              <span className="more-projects-title">{t('nav.projects')}</span>
              <span className="more-projects-subtitle">{t('home.exploreProjDesc')}</span>
            </div>
          </div>
          <div className="more-projects-action">
            <span>{t('nav.projects')}</span>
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

export default Experience;
