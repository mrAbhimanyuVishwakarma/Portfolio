import { useState } from 'react';
import { FaLinkedin } from 'react-icons/fa';
import { LuQrCode } from 'react-icons/lu';
import { useLanguage } from '../context/LanguageContext';
import QrCodeModal from './QrCodeModal';

const Contact = ({ onNavigate }) => {
  const { t } = useLanguage();
  const [activeQr, setActiveQr] = useState(null);

  const copyEmail = () => {
    const email = 'abhimanyuvishwakarma9228@gmail.com';
    navigator.clipboard.writeText(email).then(() => {
      const existingToast = document.querySelector('.toast-notification');
      if (existingToast) existingToast.remove();

      const toast = document.createElement('div');
      toast.className = 'toast-notification';
      toast.textContent = t('contact.emailCopied');
      Object.assign(toast.style, {
        position: 'fixed', bottom: '100px', left: '50%', transform: 'translateX(-50%) translateY(20px)',
        background: 'var(--text)', color: '#090b10', padding: '12px 24px', borderRadius: '999px',
        fontWeight: '700', fontSize: '13px', zIndex: '1000', opacity: '0',
        boxShadow: '0 8px 24px rgba(0,0,0,0.2)', transition: 'all 0.3s ease'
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
    <section className="section" id="about">
      <p className="section-label">{t('contact.sectionLabel')}</p>

      <div className="hero-contact-layout">
        {/* Left Side: Custom LinkedIn Card */}
        <div className="hero-profile-cell">
          <div className="custom-linkedin-card">
            <div className="card-image-container">
              <img src="/avatar-memoji.png" alt="Profile" width="400" height="400" loading="lazy" />
            </div>
            <div className="card-content">
              <div className="card-title-area">
                <h3>Abhimanyu Vishwakarma</h3>
              </div>
              <div className="card-bio">
                <div style={{ color: 'var(--text)', fontSize: '18px', marginBottom: '5px' }}>{t('contact.role')}</div>
                <div style={{ color: 'var(--muted)', fontSize: '17px' }}>
                  {t('contact.location')}
                  <div style={{ marginTop: '6px' }}>
                    <a
                      href="#contact"
                      className="contact-info-link"
                      style={{ color: '#70b5f9', textDecoration: 'none', fontWeight: '500', cursor: 'pointer' }}
                      onClick={(e) => {
                        e.preventDefault();
                        if (onNavigate) {
                          onNavigate('contact');
                        } else {
                          window.location.hash = '#contact';
                        }
                      }}
                    >
                      {t('contact.contactLink')}
                    </a>
                  </div>
                </div>
              </div>

              <div className="card-footer">
                <a
                  href="/AbhimanyuVishwakarma_Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hire-me-btn"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" /></svg>
                  {t('contact.resume')}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Name Summary / Hero Shell */}
        <div className="hero-summary-cell">
          <div className="hero-shell">
            <h1 className="hero-greeting-title">{t('contact.greeting')}</h1>

            <div className="about-summary" style={{ margin: '1.2rem 0 0 0' }}>
              <p className="hero-intro-desc" dangerouslySetInnerHTML={{ __html: t('contact.introHtml') }} />
            </div>
          </div>
        </div>

        {/* Contact Items (LinkedIn, Email, GitHub, X, YouTube) */}
        <div className="hero-contact-links-cell" id="contact">

          <div className="contact-item small-bar">
            <a
              href="https://www.linkedin.com/in/mrabhimanyu/"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-bar-stretched-link"
              aria-label="LinkedIn: in/mrabhimanyu"
            />
            <div className="contact-left">
              <div className="contact-icon" style={{ color: 'var(--text)' }}>
                <FaLinkedin style={{ width: '16px', height: '16px' }} aria-hidden="true" />
              </div>
              <div>
                <p className="contact-name">LinkedIn</p>
                <p className="contact-handle">in/mrabhimanyu</p>
              </div>
            </div>
            <div className="contact-right-actions">
              <button
                type="button"
                className="contact-bar-qr-btn"
                onClick={() => setActiveQr({
                  title: 'LinkedIn',
                  url: 'https://www.linkedin.com/in/mrabhimanyu/',
                  displayUrl: 'linkedin.com/in/mrabhimanyu',
                })}
                aria-label="Show LinkedIn QR code"
                title={t('contactPage.qrTooltip')}
              >
                <LuQrCode size={15} aria-hidden="true" />
              </button>
              <span className="contact-arrow" aria-hidden="true">↗</span>
            </div>
          </div>

          <div className="contact-item copy-email small-bar">
            <a
              href="mailto:abhimanyuvishwakarma9228@gmail.com"
              className="contact-bar-stretched-link"
              onClick={copyEmail}
              aria-label={`${t('contact.email')}: abhimanyuvishwakarma9228@gmail.com`}
            />
            <div className="contact-left">
              <div className="contact-icon" style={{ color: 'var(--text)' }}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" style={{ width: '16px', height: '16px' }} aria-hidden="true">
                  <rect x="2" y="4" width="20" height="16" rx="2"></rect>
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
                </svg>
              </div>
              <div>
                <p className="contact-name">{t('contact.email')}</p>
                <p className="contact-handle">abhimanyuvishwakarma9228@gmail.com</p>
              </div>
            </div>
            <div className="contact-right-actions">
              <button
                type="button"
                className="contact-bar-qr-btn"
                onClick={() => setActiveQr({
                  title: t('contact.email'),
                  url: 'mailto:abhimanyuvishwakarma9228@gmail.com',
                  displayUrl: 'abhimanyuvishwakarma9228@gmail.com',
                })}
                aria-label="Show Email QR code"
                title={t('contactPage.qrTooltip')}
              >
                <LuQrCode size={15} aria-hidden="true" />
              </button>
              <span className="contact-arrow" aria-hidden="true">↗</span>
            </div>
          </div>

          <div className="contact-item small-bar">
            <a
              href="https://github.com/mrAbhimanyuVishwakarma"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-bar-stretched-link"
              aria-label="GitHub: mrAbhimanyuVishwakarma"
            />
            <div className="contact-left">
              <div className="contact-icon" style={{ color: 'var(--text)' }}>
                <svg viewBox="0 0 24 24" fill="currentColor" style={{ color: 'inherit' }} aria-hidden="true">
                  <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"></path>
                </svg>
              </div>
              <div>
                <p className="contact-name">GitHub</p>
                <p className="contact-handle">mrAbhimanyuVishwakarma</p>
              </div>
            </div>
            <div className="contact-right-actions">
              <button
                type="button"
                className="contact-bar-qr-btn"
                onClick={() => setActiveQr({
                  title: 'GitHub',
                  url: 'https://github.com/mrAbhimanyuVishwakarma',
                  displayUrl: 'github.com/mrAbhimanyuVishwakarma',
                })}
                aria-label="Show GitHub QR code"
                title={t('contactPage.qrTooltip')}
              >
                <LuQrCode size={15} aria-hidden="true" />
              </button>
              <span className="contact-arrow" aria-hidden="true">↗</span>
            </div>
          </div>

          <div className="contact-item small-bar">
            <a
              href="https://x.com/mrAbhimanyu07"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-bar-stretched-link"
              aria-label="X (Twitter): mrAbhimanyu07"
            />
            <div className="contact-left">
              <div className="contact-icon" style={{ color: 'var(--text)' }}>
                <svg viewBox="0 0 24 24" fill="currentColor" style={{ color: 'inherit' }} aria-hidden="true">
                  <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z"></path>
                </svg>
              </div>
              <div>
                <p className="contact-name">X (Twitter)</p>
                <p className="contact-handle">mrAbhimanyu07</p>
              </div>
            </div>
            <div className="contact-right-actions">
              <button
                type="button"
                className="contact-bar-qr-btn"
                onClick={() => setActiveQr({
                  title: 'X (Twitter)',
                  url: 'https://x.com/mrAbhimanyu07',
                  displayUrl: 'x.com/mrAbhimanyu07',
                })}
                aria-label="Show X (Twitter) QR code"
                title={t('contactPage.qrTooltip')}
              >
                <LuQrCode size={15} aria-hidden="true" />
              </button>
              <span className="contact-arrow" aria-hidden="true">↗</span>
            </div>
          </div>

          <div className="contact-item small-bar">
            <a
              href="https://www.youtube.com/@mrAbhimanyuVishwakarma"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-bar-stretched-link"
              aria-label="YouTube: @mrAbhimanyuVishwakarma"
            />
            <div className="contact-left">
              <div className="contact-icon" style={{ color: 'var(--text)' }}>
                <svg viewBox="0 0 24 24" fill="currentColor" style={{ color: 'inherit' }} aria-hidden="true">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
              </div>
              <div>
                <p className="contact-name">YouTube</p>
                <p className="contact-handle">@mrAbhimanyuVishwakarma</p>
              </div>
            </div>
            <div className="contact-right-actions">
              <button
                type="button"
                className="contact-bar-qr-btn"
                onClick={() => setActiveQr({
                  title: 'YouTube',
                  url: 'https://www.youtube.com/@mrAbhimanyuVishwakarma',
                  displayUrl: 'youtube.com/@mrAbhimanyuVishwakarma',
                })}
                aria-label="Show YouTube QR code"
                title={t('contactPage.qrTooltip')}
              >
                <LuQrCode size={15} aria-hidden="true" />
              </button>
              <span className="contact-arrow" aria-hidden="true">↗</span>
            </div>
          </div>
        </div>
      </div>

      <QrCodeModal
        isOpen={Boolean(activeQr)}
        onClose={() => setActiveQr(null)}
        title={activeQr?.title || ''}
        url={activeQr?.url || ''}
        displayUrl={activeQr?.displayUrl}
      />
    </section>
  );
};

export default Contact;
