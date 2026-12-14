import { FaGithub, FaInstagram, FaLinkedin, FaYoutube } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
import { LuArrowUpRight } from 'react-icons/lu';
import { useLanguage } from '../context/LanguageContext';
import './ContactLinksList.css';

const EMAIL = 'abhimanyuvishwakarma9228@gmail.com';

const SOCIAL_LINKS = [
  {
    key: 'twitter',
    href: 'https://x.com/mrAbhimanyu07',
    icon: '/social icons/twitter.svg',
    MonoIcon: FaXTwitter,
    label: 'Twitter',
    sub: '@mrAbhimanyu07',
  },
  {
    key: 'instagram',
    href: 'https://instagram.com',
    icon: '/social icons/instagram.svg',
    MonoIcon: FaInstagram,
    label: 'Instagram',
    sub: '@mrabhimanyu',
  },
  {
    key: 'youtube',
    href: 'https://www.youtube.com/@mrAbhimanyuVishwakarma',
    icon: '/social icons/youtube.svg',
    MonoIcon: FaYoutube,
    label: 'YouTube',
    sub: '@mrAbhimanyuVishwakarma',
  },
  {
    key: 'github',
    href: 'https://github.com/mrAbhimanyuVishwakarma',
    icon: '/social icons/github.svg',
    MonoIcon: FaGithub,
    label: 'GitHub',
    sub: 'mrAbhimanyuVishwakarma',
  },
  {
    key: 'linkedin',
    href: 'https://www.linkedin.com/in/mrabhimanyu/',
    icon: '/social icons/linkedin.svg',
    MonoIcon: FaLinkedin,
    label: 'LinkedIn',
    sub: 'in/mrabhimanyu',
  },
];

const CLEAN_ORDER = ['github', 'twitter', 'youtube', 'instagram', 'linkedin'];

const ContactLinksList = ({ variant = 'card', includeEmail = true }) => {
  const { t } = useLanguage();
  const isClean = variant === 'clean';
  const orderedLinks = isClean
    ? CLEAN_ORDER.map((key) => SOCIAL_LINKS.find((item) => item.key === key))
    : SOCIAL_LINKS;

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
    <div
      className={`home-contact-list${isClean ? ' home-contact-list--clean' : ''}`}
      aria-label="Contact links"
    >
      {includeEmail && (
        <a
          href={`mailto:${EMAIL}`}
          onClick={copyEmail}
          className="home-contact-row"
        >
          <div className="home-contact-row-left">
            <img
              src="/social icons/mail.svg"
              alt=""
              className="home-contact-icon"
              width="18"
              height="18"
              aria-hidden="true"
            />
            {!isClean && <span className="home-contact-label">{t('contact.email')}</span>}
            <span className={isClean ? 'home-contact-id' : 'home-contact-sub'}>{EMAIL}</span>
          </div>
          <LuArrowUpRight size={15} className="home-contact-arrow" aria-hidden="true" />
        </a>
      )}

      {orderedLinks.map(({ key, href, icon, MonoIcon, label, sub }) => (
        <a
          key={key}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="home-contact-row"
          aria-label={`${label}: ${sub}`}
        >
          <div className="home-contact-row-left">
            {isClean ? (
              <MonoIcon className="home-contact-mono-icon" aria-hidden="true" />
            ) : (
              <img
                src={icon}
                alt=""
                className="home-contact-icon"
                width="18"
                height="18"
                aria-hidden="true"
              />
            )}
            {!isClean && <span className="home-contact-label">{label}</span>}
            <span className={isClean ? 'home-contact-id' : 'home-contact-sub'}>{sub}</span>
          </div>
          <LuArrowUpRight size={15} className="home-contact-arrow" aria-hidden="true" />
        </a>
      ))}
    </div>
  );
};

export default ContactLinksList;
