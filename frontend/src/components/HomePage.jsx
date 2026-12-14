import { useEffect, useState } from 'react';
import { FaEnvelope, FaGithub, FaInstagram, FaLinkedin, FaYoutube } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
import { LuArrowRight } from 'react-icons/lu';
import { useLanguage } from '../context/LanguageContext';
import './HomePage.css';

const EMAIL = 'abhimanyuvishwakarma9228@gmail.com';

const SOCIAL_ICONS = [
  {
    key: 'github',
    href: 'https://github.com/mrAbhimanyuVishwakarma',
    Icon: FaGithub,
    label: 'GitHub',
  },
  {
    key: 'twitter',
    href: 'https://x.com/mrAbhimanyu07',
    Icon: FaXTwitter,
    label: 'Twitter',
  },
  {
    key: 'youtube',
    href: 'https://www.youtube.com/@mrAbhimanyuVishwakarma',
    Icon: FaYoutube,
    label: 'YouTube',
  },
  {
    key: 'instagram',
    href: 'https://instagram.com',
    Icon: FaInstagram,
    label: 'Instagram',
  },
  {
    key: 'linkedin',
    href: 'https://www.linkedin.com/in/mrabhimanyu/',
    Icon: FaLinkedin,
    label: 'LinkedIn',
  },
];

const TypewriterGreeting = ({ text }) => {
  const [state, setState] = useState({ length: 0, phase: 'typing' });

  useEffect(() => {
    const delay =
      state.phase === 'typing'
        ? state.length < text.length
          ? 75
          : 5000
        : state.length > 0
          ? 40
          : 450;

    const timeoutId = setTimeout(() => {
      setState((prev) => {
        if (prev.phase === 'typing') {
          if (prev.length < text.length) {
            return { length: prev.length + 1, phase: 'typing' };
          }
          return { length: Math.max(prev.length - 1, 0), phase: 'deleting' };
        }
        if (prev.length > 0) {
          return { length: prev.length - 1, phase: 'deleting' };
        }
        return { length: 0, phase: 'typing' };
      });
    }, delay);

    return () => clearTimeout(timeoutId);
  }, [state, text]);

  const visible = text.slice(0, state.length);
  const commaMatch = text.match(/,\s*|、/);
  const breakIndex = commaMatch ? commaMatch.index + commaMatch[0].length : -1;
  const hasSecondLine = breakIndex > 0 && visible.length > breakIndex;
  const firstLine = hasSecondLine ? visible.slice(0, breakIndex).trimEnd() : visible;
  const secondLine = hasSecondLine ? visible.slice(breakIndex) : '';

  return (
    <h1 className="home-greeting" aria-label={text}>
      <span>{firstLine}</span>
      {hasSecondLine && <br />}
      {hasSecondLine && <span>{secondLine}</span>}
      <span className="home-cursor" aria-hidden="true" />
    </h1>
  );
};

const HomePage = ({ onNavigate }) => {
  const { t } = useLanguage();
  const fullGreeting = t('home.greeting');

  const copyEmail = (e) => {
    e.preventDefault();
    navigator.clipboard.writeText(EMAIL).then(() => {
      const existingToast = document.querySelector('.toast-notification');
      if (existingToast) existingToast.remove();

      const toast = document.createElement('div');
      toast.className = 'toast-notification';
      toast.textContent = t('contact.emailCopied');
      Object.assign(toast.style, {
        position: 'fixed',
        bottom: '100px',
        left: '50%',
        transform: 'translateX(-50%) translateY(20px)',
        background: 'var(--text)',
        color: 'var(--bg)',
        padding: '12px 24px',
        borderRadius: '999px',
        fontWeight: '700',
        fontSize: '13px',
        zIndex: '1000',
        opacity: '0',
        boxShadow: '0 8px 24px rgba(0,0,0,0.2)',
        transition: 'all 0.3s ease',
      });
      document.body.appendChild(toast);

      requestAnimationFrame(() => {
        toast.style.opacity = '1';
        toast.style.transform = 'translateX(-50%) translateY(0)';
      });
      setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateX(-50%) translateY(20px)';
        setTimeout(() => toast.remove(), 300);
      }, 2500);
    });
  };

  return (
    <main className="home-page">
      <div className="home-minimal-hero">
        <TypewriterGreeting key={fullGreeting} text={fullGreeting} />

        <div
          className="home-tagline"
          dangerouslySetInnerHTML={{ __html: t('home.introHtml') }}
        />

        <button
          type="button"
          className="home-journey-link"
          onClick={() => onNavigate('about', 'about')}
        >
          <span>{t('home.exploreJourneyCta')}</span>
          <LuArrowRight size={22} className="home-journey-arrow" aria-hidden="true" />
        </button>

        <div className="home-social-icons" aria-label="Social links">
          <a
            href={`mailto:${EMAIL}`}
            onClick={copyEmail}
            className="home-social-icon-link"
            aria-label={t('contact.email')}
            title={EMAIL}
          >
            <FaEnvelope size={28} aria-hidden="true" />
          </a>
          {SOCIAL_ICONS.map(({ key, href, Icon, label }) => (
            <a
              key={key}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="home-social-icon-link"
              aria-label={label}
              title={label}
            >
              <Icon size={28} aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>
    </main>
  );
};

export default HomePage;
