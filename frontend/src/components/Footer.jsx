import { useState, useRef, useEffect } from 'react';
import { FaLinkedinIn, FaGithub, FaXTwitter, FaInstagram, FaEnvelope } from 'react-icons/fa6';
import { useLanguage } from '../context/LanguageContext';
import './Footer.css';

const Footer = ({ onNavigate, openLegalModal }) => {
  const { language, setLanguage, t, languages } = useLanguage();
  const [isLangOpen, setIsLangOpen] = useState(false);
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
            {t('footer.copyright')}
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

        <details className="footer-seo-details">
          <summary className="footer-seo-summary">
            <span>About mrabhimanyu.com</span>
          </summary>
          <div className="footer-seo-card">
            <h2 className="footer-seo-title">
              About mrabhimanyu.com — Engineering Portfolio, Automation Tools &amp; Full-Stack Software
            </h2>
            <p>
              Welcome to <strong>mrabhimanyu.com</strong>, the official engineering portfolio and software showcase of
              Abhimanyu Vishwakarma, a Platform Developer and Software Engineer based in Bengaluru, India. Designed as
              more than a static resume, mrabhimanyu.com brings together enterprise backend architecture, internal
              developer automation tools, cross-platform mobile applications, high-performance Windows desktop
              utilities, full-stack web products, and interactive HTML5 browser mini-games in one fast, responsive
              experience.
            </p>
            <p>
              At its core, mrabhimanyu.com highlights hands-on software engineering across Java, Spring Boot, Apache
              Kafka, React, Python, C++, and C# (.NET 8). In enterprise environments supporting Travelers Insurance at
              Cognizant, Abhimanyu has progressed from Engineer to Platform Developer, building scalable backend
              services, business rule workflows in IBM ODM, and event-driven microservices. Alongside production
              platform development, he engineered dedicated internal automation tools—including{' '}
              <strong>TCO Automation</strong>, <strong>BRM Forms Automation Tool</strong>, and{' '}
              <strong>Release Automation</strong>—to eliminate repetitive manual effort across multi-environment
              verification, JIRA-driven test plan and XML request generation, branch comparison, and deployment
              diagnostics.
            </p>
            <p>
              Beyond enterprise automation, mrabhimanyu.com serves as a live catalog for personal full-stack and
              systems engineering tools built from the ground up. Flagship web platforms include{' '}
              <strong>AxeDrobe</strong>, a microservices-based e-commerce order management system powered by Java,
              Spring Boot, Kafka, MySQL, Docker, and React; <strong>EatOne</strong>, a full-stack snack storefront
              with owner inventory dashboards, Supabase PostgreSQL, and Vercel serverless functions; and{' '}
              <strong>HouseHelp_dgp</strong>, a mobile-first local service booking platform with dynamic pricing.
              Each project card on mrabhimanyu.com provides direct links to source repositories, live deployments, and
              downloadable releases so recruiters, engineers, and collaborators can inspect both architecture and real
              working software.
            </p>
            <p>
              The portfolio also showcases native desktop and mobile tools crafted for everyday performance and
              productivity. <strong>AxePower</strong> is a Windows desktop utility built with C#, WPF, .NET 8, and
              MVVM architecture that automatically switches laptop power plans between Eco, Smart, and Beast modes
              based on charger status. <strong>SmoothCam</strong> leverages C++, DirectShow virtual camera drivers,
              OpenCV, and DirectML GPU upscaling to enhance webcam streams up to 60 FPS and 4K with background blur
              and low-light correction. For mobile and browser productivity, <strong>Brownie Water Tracker</strong>{' '}
              delivers a cross-platform React Native and Expo hydration companion with Supabase sync, while{' '}
              <strong>SyncNotes</strong> pairs a Chrome extension with a PeerJS real-time companion web app for instant
              cross-device notes and document previews.
            </p>
            <p>
              Every detail of mrabhimanyu.com is engineered for accessibility, speed, and global usability. Visitors
              can switch between five languages—English, German, French, Spanish, and Japanese—toggle between dark
              and light themes, scan instant QR codes on the Contact page to open links directly on mobile, or unwind
              in the Interactive Arcade featuring custom HTML5 Canvas games such as Football, F1 Grand Prix, and Jet
              Sky Strike. Whether you are a hiring manager evaluating backend Java and Spring Boot expertise, a
              fellow developer exploring automation workflows, or a collaborator looking to build something new,
              mrabhimanyu.com gives you a transparent, interactive view into how ideas become reliable production
              software.
            </p>
          </div>
        </details>
      </div>
    </footer>
  );
};

export default Footer;
