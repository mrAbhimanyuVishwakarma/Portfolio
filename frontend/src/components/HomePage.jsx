import { LuArrowRight, LuArrowUpRight, LuMail } from 'react-icons/lu';
import { useLanguage } from '../context/LanguageContext';
import './HomePage.css';

const EMAIL = 'abhimanyuvishwakarma9228@gmail.com';

const HomePage = ({ onNavigate }) => {
  const { t } = useLanguage();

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
      <div className="home-hero-grid">
        {/* Left: General Introduction */}
        <div className="home-intro-col">
          <h1 className="home-greeting">{t('home.greeting')}</h1>

          <p
            className="home-tagline"
            dangerouslySetInnerHTML={{ __html: t('home.introHtml') }}
          />

          <div className="home-cta-row">
            <button
              type="button"
              className="home-btn-primary"
              onClick={() => onNavigate('about', 'about')}
            >
              <span>{t('home.aboutCta')}</span>
              <LuArrowRight size={16} aria-hidden="true" />
            </button>

            <button
              type="button"
              className="home-btn-secondary"
              onClick={() => onNavigate('contact')}
            >
              <LuMail size={15} aria-hidden="true" />
              <span>{t('home.contactCta')}</span>
            </button>
          </div>
        </div>

        {/* Right: Quick Identity & Direct Contact */}
        <div className="home-connect-card">
          <div className="home-identity-header">
            <img
              src="/avatar-memoji.png"
              alt="Abhimanyu Vishwakarma"
              className="home-avatar"
              width="60"
              height="60"
            />
            <div className="home-identity-text">
              <h2>Abhimanyu Vishwakarma</h2>
            </div>
          </div>

          <div className="home-contact-list" aria-label="Contact links">
            {/* 1. Mail */}
            <a
              href={`mailto:${EMAIL}`}
              onClick={copyEmail}
              className="home-contact-row"
            >
              <div className="home-contact-row-left">
                <img src="/social icons/mail.svg" alt="" className="home-contact-icon" width="18" height="18" aria-hidden="true" />
                <span className="home-contact-label">{t('contact.email')}</span>
                <span className="home-contact-sub">{EMAIL}</span>
              </div>
              <LuArrowUpRight size={15} className="home-contact-arrow" aria-hidden="true" />
            </a>

            {/* 2. Twitter */}
            <a
              href="https://x.com/mrAbhimanyu07"
              target="_blank"
              rel="noopener noreferrer"
              className="home-contact-row"
            >
              <div className="home-contact-row-left">
                <img src="/social icons/twitter.svg" alt="" className="home-contact-icon" width="18" height="18" aria-hidden="true" />
                <span className="home-contact-label">Twitter</span>
                <span className="home-contact-sub">@mrAbhimanyu07</span>
              </div>
              <LuArrowUpRight size={15} className="home-contact-arrow" aria-hidden="true" />
            </a>

            {/* 3. Instagram */}
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="home-contact-row"
            >
              <div className="home-contact-row-left">
                <img src="/social icons/instagram.svg" alt="" className="home-contact-icon" width="18" height="18" aria-hidden="true" />
                <span className="home-contact-label">Instagram</span>
                <span className="home-contact-sub">@mrabhimanyu</span>
              </div>
              <LuArrowUpRight size={15} className="home-contact-arrow" aria-hidden="true" />
            </a>

            {/* 4. YouTube */}
            <a
              href="https://www.youtube.com/@mrAbhimanyuVishwakarma"
              target="_blank"
              rel="noopener noreferrer"
              className="home-contact-row"
            >
              <div className="home-contact-row-left">
                <img src="/social icons/youtube.svg" alt="" className="home-contact-icon" width="18" height="18" aria-hidden="true" />
                <span className="home-contact-label">YouTube</span>
                <span className="home-contact-sub">@mrAbhimanyuVishwakarma</span>
              </div>
              <LuArrowUpRight size={15} className="home-contact-arrow" aria-hidden="true" />
            </a>

            {/* 5. GitHub */}
            <a
              href="https://github.com/mrAbhimanyuVishwakarma"
              target="_blank"
              rel="noopener noreferrer"
              className="home-contact-row"
            >
              <div className="home-contact-row-left">
                <img src="/social icons/github.svg" alt="" className="home-contact-icon" width="18" height="18" aria-hidden="true" />
                <span className="home-contact-label">GitHub</span>
                <span className="home-contact-sub">mrAbhimanyuVishwakarma</span>
              </div>
              <LuArrowUpRight size={15} className="home-contact-arrow" aria-hidden="true" />
            </a>

            {/* 6. LinkedIn */}
            <a
              href="https://www.linkedin.com/in/mrabhimanyu/"
              target="_blank"
              rel="noopener noreferrer"
              className="home-contact-row"
            >
              <div className="home-contact-row-left">
                <img src="/social icons/linkedin.svg" alt="" className="home-contact-icon" width="18" height="18" aria-hidden="true" />
                <span className="home-contact-label">LinkedIn</span>
                <span className="home-contact-sub">in/mrabhimanyu</span>
              </div>
              <LuArrowUpRight size={15} className="home-contact-arrow" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Quick Explore Strip */}
      <div className="home-explore-strip">
        <button
          type="button"
          className="home-explore-card"
          onClick={() => onNavigate('about', 'experience')}
        >
          <div className="home-explore-title">
            <span>{t('home.exploreExpTitle')}</span>
            <LuArrowRight size={15} aria-hidden="true" />
          </div>
          <span className="home-explore-desc">{t('home.exploreExpDesc')}</span>
        </button>

        <button
          type="button"
          className="home-explore-card"
          onClick={() => onNavigate('about', 'work')}
        >
          <div className="home-explore-title">
            <span>{t('home.exploreProjTitle')}</span>
            <LuArrowRight size={15} aria-hidden="true" />
          </div>
          <span className="home-explore-desc">{t('home.exploreProjDesc')}</span>
        </button>

        <button
          type="button"
          className="home-explore-card"
          onClick={() => onNavigate('arcade')}
        >
          <div className="home-explore-title">
            <span>{t('home.exploreArcadeTitle')}</span>
            <LuArrowRight size={15} aria-hidden="true" />
          </div>
          <span className="home-explore-desc">{t('home.exploreArcadeDesc')}</span>
        </button>
      </div>
    </main>
  );
};

export default HomePage;
