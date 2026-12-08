import { useEffect, useRef, useState } from 'react';
import { LuX, LuSun, LuMoon } from 'react-icons/lu';
import { FaLinkedin, FaGithub, FaEnvelope } from 'react-icons/fa';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';
import './MobileMenu.css';

const MobileMenu = ({ isMenuOpen, setIsMenuOpen, currentPage, onNavigate, openLegalModal }) => {
  const { theme, toggleTheme } = useTheme();
  const { language: selectedLang, setLanguage: setSelectedLang, t, languages: LANGUAGES } = useLanguage();
  const navigatingRef = useRef(false);
  const langWrapperRef = useRef(null);
  const [isLangOpen, setIsLangOpen] = useState(false);

  // Close language dropdown when clicking outside

  useEffect(() => {
    if (!isLangOpen) return;
    const handleOutsideClick = (e) => {
      if (langWrapperRef.current && !langWrapperRef.current.contains(e.target)) {
        setIsLangOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('touchstart', handleOutsideClick);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('touchstart', handleOutsideClick);
    };
  }, [isLangOpen]);

  // Freeze the page behind the menu on mobile/iOS
  useEffect(() => {
    if (!isMenuOpen) {
      navigatingRef.current = false;
      return;
    }
    const scrollY = window.scrollY;
    document.body.classList.add('menu-open');
    document.body.style.top = `-${scrollY}px`;
    document.documentElement.style.overflow = 'hidden';
    return () => {
      document.body.classList.remove('menu-open');
      document.body.style.top = '';
      document.documentElement.style.overflow = '';
      if (!navigatingRef.current) {
        window.scrollTo({ top: scrollY, behavior: 'instant' });
      }
    };
  }, [isMenuOpen]);

  // Close on Escape key
  useEffect(() => {
    if (!isMenuOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setIsMenuOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [isMenuOpen, setIsMenuOpen]);

  const closeMenu = () => {
    setIsLangOpen(false);
    setIsMenuOpen(false);
  };

  const handleScrollTop = (e) => {
    e.preventDefault();
    if (window.location.hash && window.location.hash !== '') {
      window.history.pushState(null, '', window.location.pathname);
    }
    navigatingRef.current = true;
    closeMenu();
    setTimeout(() => {
      if (onNavigate) onNavigate('home', 'top');
    }, 60);
  };

  const handleNavClick = (page, targetId) => (e) => {
    e.preventDefault();
    navigatingRef.current = true;
    closeMenu();
    setTimeout(() => {
      if (onNavigate) onNavigate(page, targetId);
    }, 60);
  };

  return (
    <div
      className={`mobile-menu-overlay ${isMenuOpen ? 'open' : ''} ${theme === 'light' ? 'light' : 'dark'}`}
      onClick={closeMenu}
      onWheel={(e) => e.stopPropagation()}
      onTouchMove={(e) => e.stopPropagation()}
      id="mobile-menu"
      aria-hidden={!isMenuOpen}
    >
      <button
        type="button"
        className="mobile-menu-close-btn"
        onClick={closeMenu}
        aria-label="Close menu"
      >
        <LuX size={30} />
      </button>

      <div className="mobile-menu-content" onClick={(e) => e.stopPropagation()}>
        {/* Header: Profile Avatar & Name */}
        <div className="mobile-menu-header">
          <a href="#" onClick={handleScrollTop} className="memoji-wrapper" aria-label="Home">
            <img src="/avatar-memoji.png" alt="Abhimanyu Vishwakarma" className="memoji" width="96" height="96" loading="lazy" />
          </a>
          <h2 className="mobile-menu-name" onClick={handleScrollTop} style={{ cursor: 'pointer' }}>Abhimanyu Vishwakarma</h2>
        </div>

        {/* Navigation Links */}
        <div className="mobile-menu-links">
          <a
            href="#about"
            className={currentPage === 'home' && (!window.location.hash || window.location.hash === '#' || window.location.hash === '#about') ? 'active' : ''}
            onClick={handleNavClick('home', 'about')}
          >
            {t('nav.about')}
          </a>
          <a
            href="#experience"
            onClick={handleNavClick('home', 'experience')}
          >
            {t('nav.experience')}
          </a>
          <a
            href="#work"
            onClick={handleNavClick('home', 'work')}
          >
            {t('nav.projects')}
          </a>
          <a
            href="#arcade"
            className={currentPage === 'arcade' ? 'active' : ''}
            onClick={handleNavClick('arcade')}
          >
            {t('nav.arcade')}
          </a>
          <a
            href="#contact"
            className={currentPage === 'contact' ? 'active' : ''}
            onClick={handleNavClick('contact')}
          >
            {t('nav.contact')}
          </a>
        </div>

        {/* Options Row: Theme Toggle & Language */}
        <div className="mobile-menu-options">
          <button
            type="button"
            className="mobile-theme-toggle"
            onClick={toggleTheme}
            aria-label={theme === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
          >
            {theme === 'light' ? <LuMoon size={22} /> : <LuSun size={22} />}
            <span>{theme === 'light' ? t('mobile.darkMode') : t('mobile.lightMode')}</span>
          </button>

          <div className="mobile-lang-wrapper" ref={langWrapperRef}>
            <button
              type="button"
              className="mobile-lang-picker"
              title={LANGUAGES.find((l) => l.code === selectedLang)?.label || 'English'}
              aria-haspopup="listbox"
              aria-expanded={isLangOpen}
              onClick={() => setIsLangOpen((prev) => !prev)}
            >
              <span className="lang-flag">{selectedLang}</span>
              <span className={`lang-arrow ${isLangOpen ? 'open' : ''}`}>▾</span>
            </button>

            {isMenuOpen && isLangOpen && (
              <ul className="mobile-lang-dropdown" role="listbox" aria-label="Select language">
                {LANGUAGES.map((lang) => (
                  <li key={lang.code} role="option" aria-selected={selectedLang === lang.code}>
                    <button
                      type="button"
                      className={`mobile-lang-option ${selectedLang === lang.code ? 'active' : ''}`}
                      onClick={() => {
                        setSelectedLang(lang.code);
                        setIsLangOpen(false);
                      }}
                    >
                      <span className="lang-option-code">{lang.code}</span>
                      <span className="lang-option-label">{lang.label}</span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {/* Social Links */}
        <div className="mobile-menu-social">
          <a
            href="https://www.linkedin.com/in/mrabhimanyu/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
          >
            <FaLinkedin size={32} />
          </a>
          <a
            href="https://github.com/mrAbhimanyuVishwakarma"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
          >
            <FaGithub size={32} />
          </a>
          <a
            href="mailto:abhimanyuvishwakarma9228@gmail.com"
            aria-label="Email"
          >
            <FaEnvelope size={32} />
          </a>
        </div>

        {/* Copyright & Legal */}
        <div className="mobile-copyright-notice">
          <p>{t('mobile.copyright')}</p>
          <div className="mobile-menu-legal">
            <button
              type="button"
              className="privacy-legal-trigger"
              onClick={() => {
                closeMenu();
                if (openLegalModal) openLegalModal();
              }}
            >
              {t('mobile.privacyLegal')}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MobileMenu;
