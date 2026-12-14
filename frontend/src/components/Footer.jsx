import { useState, useRef, useEffect } from 'react';
import { FaLinkedinIn, FaGithub, FaXTwitter, FaInstagram, FaEnvelope } from 'react-icons/fa6';
import { useLanguage } from '../context/LanguageContext';
import './Footer.css';

const Footer = ({ onNavigate, openLegalModal }) => {
  const { language, setLanguage, t, languages } = useLanguage();
  const [isLangOpen, setIsLangOpen] = useState(false);
  const [isSeoOpen, setIsSeoOpen] = useState(false);
  const langWrapperRef = useRef(null);

  useEffect(() => {
    if (!isLangOpen) return;
    const handleOutside = (e) => {
      if (langWrapperRef.current && !langWrapperRef.current.contains(e.target)) {
        setIsLangOpen(false);
      }
    };
    const handleKey = (e) => {
      if (e.key === 'Escape') setIsLangOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('touchstart', handleOutside);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('touchstart', handleOutside);
      document.removeEventListener('keydown', handleKey);
    };
  }, [isLangOpen]);
  const handleNav = (page, targetId) => (e) => {
    e.preventDefault();
    if (onNavigate) {
      onNavigate(page, targetId);
    }
  };

  return (
    <footer className="site-footer">
      <div className="footer-container">
        {/* Top Row: Brand Info, Navigation Links, Social Icons */}
        <div className="footer-top-row">
          <div className="footer-brand">
            <h2 
              className="footer-title"
              onClick={handleNav('home', 'top')}
              role="button"
              tabIndex={0}
              aria-label="Back to home top"
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleNav('home', 'top')(e);
                }
              }}
            >
              Abhimanyu Vishwakarma
            </h2>
            <p className="footer-subtitle">{t('footer.subtitle')}</p>
          </div>

          <nav className="footer-nav" aria-label="Footer Navigation">
            <a 
              href="#about" 
              onClick={handleNav('about', 'about')}
            >
              {t('nav.about')}
            </a>
            <a 
              href="#work" 
              onClick={handleNav('projects')}
            >
              {t('nav.projects')}
            </a>
            <a 
              href="#arcade" 
              onClick={handleNav('arcade')}
            >
              {t('nav.arcade')}
            </a>
            <a 
              href="#contact" 
              onClick={handleNav('contact')}
            >
              {t('nav.contact')}
            </a>
          </nav>

          <div className="footer-socials" aria-label="Social Profiles">
            <a 
              href="https://www.linkedin.com/in/mrabhimanyu/" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="footer-social-btn" 
              aria-label="LinkedIn Profile"
            >
              <FaLinkedinIn aria-hidden="true" />
            </a>
            <a 
              href="https://github.com/mrAbhimanyuVishwakarma" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="footer-social-btn" 
              aria-label="GitHub Profile"
            >
              <FaGithub aria-hidden="true" />
            </a>
            <a 
              href="https://x.com/mrAbhimanyu07" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="footer-social-btn" 
              aria-label="X (Twitter) Profile"
            >
              <FaXTwitter aria-hidden="true" />
            </a>
            <a 
              href="https://instagram.com" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="footer-social-btn" 
              aria-label="Instagram Profile"
            >
              <FaInstagram aria-hidden="true" />
            </a>
            <a 
              href="mailto:abhimanyuvishwakarma9228@gmail.com" 
              className="footer-social-btn" 
              aria-label="Send Direct Email"
            >
              <FaEnvelope aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Crisp Horizontal Divider */}
        <div className="footer-divider" role="separator" />

        {/* Bottom Row: Copyright, Legal Links, Location */}
        <div className="footer-bottom-row">
          <div className="footer-copyright">
            <button
              type="button"
              className="footer-copyright-btn"
              onClick={() => setIsSeoOpen((prev) => !prev)}
              aria-expanded={isSeoOpen}
              title="About mrabhimanyu.com"
            >
              {t('footer.copyright')}
            </button>
          </div>

          <div className="footer-legal-links">
            <button
              type="button"
              className="footer-legal-btn"
              onClick={openLegalModal}
              aria-label="Open Legal Notice modal"
            >
              {t('footer.legalNotice')}
            </button>
            <button
              type="button"
              className="footer-legal-btn"
              onClick={openLegalModal}
              aria-label="Open Privacy Policy modal"
            >
              {t('footer.privacyPolicy')}
            </button>

            <div className="footer-lang-wrapper" ref={langWrapperRef}>
              <button
                type="button"
                className="footer-lang-btn"
                onClick={() => setIsLangOpen((prev) => !prev)}
                aria-haspopup="listbox"
                aria-expanded={isLangOpen}
                title={languages.find((l) => l.code === language)?.label || 'English'}
              >
                <span>{language}</span>
                <span className={`footer-lang-caret ${isLangOpen ? 'open' : ''}`}>▾</span>
              </button>

              {isLangOpen && (
                <ul className="footer-lang-dropdown" role="listbox" aria-label="Select language">
                  {languages.map((lang) => (
                    <li key={lang.code} role="option" aria-selected={language === lang.code}>
                      <button
                        type="button"
                        className={`footer-lang-option ${language === lang.code ? 'active' : ''}`}
                        onClick={() => {
                          setLanguage(lang.code);
                          setIsLangOpen(false);
                        }}
                      >
                        <span className="footer-lang-code">{lang.code}</span>
                        <span className="footer-lang-label">{lang.label}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          <div className="footer-location">
            {t('footer.madeIn')}
          </div>
        </div>

        <details className="footer-seo-details" open={isSeoOpen}>
          <summary className="footer-seo-summary-hidden" aria-hidden="true" tabIndex={-1} />
          <div className="footer-seo-card">
            <div className="footer-seo-header">
              <h2 className="footer-seo-title">
                About mrabhimanyu.com — Platform Developer &amp; Full-Stack Software Portfolio
              </h2>
              <p className="footer-seo-lead">
                <strong>mrabhimanyu.com</strong> is the official engineering portfolio of{' '}
                <strong>Abhimanyu Vishwakarma</strong>, a Platform Developer and Software Engineer in Bengaluru, India.
                Built as an interactive software showcase rather than a static resume, mrabhimanyu.com brings together
                enterprise backend systems, internal automation tools, full-stack web apps, desktop utilities, mobile
                apps, and HTML5 browser games.
              </p>
            </div>

            <div className="footer-seo-grid">
              <div className="footer-seo-block">
                <h3>Enterprise Backend &amp; Automation</h3>
                <p>
                  Supporting Travelers Insurance at Cognizant, Abhimanyu progressed from Engineer to Platform Developer,
                  building scalable <strong>Java</strong>, <strong>Spring Boot</strong>, and <strong>Apache Kafka</strong>{' '}
                  microservices alongside <strong>IBM ODM</strong> business rule workflows. He also built internal
                  automation tools—<strong>TCO Automation</strong>, <strong>BRM Forms Automation Tool</strong>, and{' '}
                  <strong>Release Automation</strong>—using <strong>Python</strong> and <strong>PowerShell</strong> to
                  streamline multi-environment verification, JIRA-driven test generation, and CI/CD release validation.
                </p>
              </div>

              <div className="footer-seo-block">
                <h3>Full-Stack Web Applications</h3>
                <p>
                  On <strong>mrabhimanyu.com</strong>, the Projects catalog features production web software built end
                  to end: <strong>AxeDrobe</strong> (microservices e-commerce order management with Java, Spring Boot,
                  Kafka, MySQL, Docker, and React), <strong>EatOne</strong> (full-stack snack storefront with Supabase
                  PostgreSQL and Vercel serverless functions), and <strong>HouseHelp_dgp</strong> (mobile-first local
                  service booking with dynamic pricing). Every project links directly to its GitHub repository and live
                  deployment.
                </p>
              </div>

              <div className="footer-seo-block">
                <h3>Desktop &amp; Mobile Utilities</h3>
                <p>
                  Beyond the web, mrabhimanyu.com showcases native tools engineered for daily performance:{' '}
                  <strong>AxePower</strong> (C#, WPF, .NET 8 MVVM Windows utility that switches laptop power plans
                  automatically), <strong>SmoothCam</strong> (C++, DirectShow, OpenCV, and DirectML 4K/60 FPS virtual
                  camera enhancer), <strong>Brownie Water Tracker</strong> (React Native &amp; Expo hydration app with
                  Supabase sync), and <strong>SyncNotes</strong> (Chrome extension with PeerJS real-time note sharing).
                </p>
              </div>

              <div className="footer-seo-block">
                <h3>Fast, Multilingual &amp; Interactive</h3>
                <p>
                  Every detail of <strong>mrabhimanyu.com</strong> is designed for speed, accessibility, and global
                  reach—supporting five languages (English, German, French, Spanish, and Japanese), dark and light
                  themes, instant QR code sharing on the Contact page, and an Interactive Arcade featuring custom HTML5
                  Canvas games including Football, F1 Grand Prix, and Jet Sky Strike.
                </p>
              </div>
            </div>
          </div>
        </details>
      </div>
    </footer>
  );
};

export default Footer;
