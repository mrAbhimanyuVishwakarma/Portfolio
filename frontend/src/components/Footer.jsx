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
              href="#experience" 
              onClick={handleNav('about', 'experience')}
            >
              {t('nav.experience')}
            </a>
            <a 
              href="#work" 
              onClick={handleNav('about', 'work')}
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
      </div>
    </footer>
  );
};

export default Footer;
