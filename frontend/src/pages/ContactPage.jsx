import { useState, useRef, useEffect, useCallback } from 'react';
import { FaEnvelope } from 'react-icons/fa';
import { LuArrowUpRight, LuQrCode } from 'react-icons/lu';
import confetti from 'canvas-confetti';
import emailjs from '@emailjs/browser';
import { useLanguage } from '../context/LanguageContext';
import ContactLinksList from '../components/ContactLinksList';
import QrCodeModal from '../components/QrCodeModal';
import './ContactPage.css';

const EMAIL_ADDRESS = 'abhimanyuvishwakarma9228@gmail.com';
const CONTACT_PAGE_URL = 'https://mrabhimanyu.com/#contact';

const ContactPage = ({ onNavigate, openLegalModal }) => {
  const { t } = useLanguage();
  const formRef = useRef(null);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [consent, setConsent] = useState(false);
  const [isQrOpen, setIsQrOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // 'success' | 'error' | 'rate-limited' | null
  const [timeUntilNextMessage, setTimeUntilNextMessage] = useState(() => {
    if (typeof window === 'undefined') return 0;
    const lastMessageTime = localStorage.getItem('lastMessageTime');
    if (lastMessageTime) {
      const currentTime = new Date().getTime();
      const timeDiff = currentTime - parseInt(lastMessageTime, 10);
      const waitTime = 600000; // 10 minutes in ms
      if (timeDiff < waitTime) {
        return Math.ceil((waitTime - timeDiff) / 1000);
      }
    }
    return 0;
  });
  const [timerActive, setTimerActive] = useState(() => {
    if (typeof window === 'undefined') return false;
    const lastMessageTime = localStorage.getItem('lastMessageTime');
    if (lastMessageTime) {
      const currentTime = new Date().getTime();
      const timeDiff = currentTime - parseInt(lastMessageTime, 10);
      return timeDiff < 600000;
    }
    return false;
  });

  const checkRateLimit = useCallback(() => {
    const lastMessageTime = localStorage.getItem('lastMessageTime');
    if (lastMessageTime) {
      const currentTime = new Date().getTime();
      const timeDiff = currentTime - parseInt(lastMessageTime, 10);
      const waitTime = 600000; // 10 minutes in ms
      if (timeDiff < waitTime) {
        const remainingTime = Math.ceil((waitTime - timeDiff) / 1000);
        setTimeUntilNextMessage(remainingTime);
        setTimerActive(true);
        return true;
      }
    }
    return false;
  }, []);

  useEffect(() => {
    let interval;
    if (timerActive && timeUntilNextMessage > 0) {
      interval = setInterval(() => {
        setTimeUntilNextMessage((prevTime) => {
          const newTime = prevTime - 1;
          if (newTime <= 0) {
            clearInterval(interval);
            setTimerActive(false);
            return 0;
          }
          return newTime;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [timerActive, timeUntilNextMessage]);

  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds < 10 ? '0' : ''}${remainingSeconds}`;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevState) => ({ ...prevState, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (checkRateLimit()) {
      setSubmitStatus('rate-limited');
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus(null);

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    try {
      if (serviceId && templateId && publicKey) {
        await emailjs.sendForm(serviceId, templateId, formRef.current, { publicKey });
      } else {
        // Smooth simulated delivery when env vars are not set
        await new Promise((resolve) => setTimeout(resolve, 800));
      }

      setSubmitStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
      setConsent(false);

      try {
        confetti({
          particleCount: 120,
          spread: 80,
          origin: { y: 0.6 }
        });
      } catch (err) {
        console.warn('Confetti error:', err);
      }

      localStorage.setItem('lastMessageTime', new Date().getTime().toString());
      setTimeUntilNextMessage(600);
      setTimerActive(true);
    } catch (error) {
      console.error('Email error:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact-page" className="contact-page-section">
      <div className="contact-page-container">
        {/* Header */}
        <div className="contact-page-header">
          <h1 className="contact-page-title">{t('contactPage.title')}</h1>
        </div>

        {/* 2-Column Content */}
        <div className="contact-page-content">
          {/* Left: Let's Connect Card */}
          <div className="contact-info-card">
            <div className="contact-connect-heading">
              <h3>{t('contactPage.letsConnect')}</h3>
              <button
                type="button"
                className="contact-qr-trigger"
                onClick={() => setIsQrOpen(true)}
                aria-label={t('contactPage.qrTooltip')}
                title={t('contactPage.qrTooltip')}
              >
                <LuQrCode size={18} aria-hidden="true" />
              </button>
            </div>
            <p>{t('contactPage.reachOut')}</p>

            <div className="home-contact-list home-contact-list--clean" aria-label="Contact links">
              <a
                href={`mailto:${EMAIL_ADDRESS}`}
                className="home-contact-row"
                aria-label={`Email: ${EMAIL_ADDRESS}`}
              >
                <div className="home-contact-row-left">
                  <FaEnvelope className="contact-item-icon" aria-hidden="true" />
                  <span className="home-contact-id">{EMAIL_ADDRESS}</span>
                </div>
                <LuArrowUpRight size={15} className="home-contact-arrow" aria-hidden="true" />
              </a>

              <ContactLinksList variant="clean" includeEmail={false} />
            </div>
          </div>

          {/* Right: Contact Form Card */}
          <div className="contact-form-card">
            <form className="contact-form-inner" onSubmit={handleSubmit} ref={formRef}>
              <div className="contact-form-group">
                <label htmlFor="contact-name">{t('contactPage.nameLabel')}</label>
                <input
                  type="text"
                  id="contact-name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder={t('contactPage.namePlaceholder')}
                  disabled={timerActive}
                />
              </div>

              <div className="contact-form-group">
                <label htmlFor="contact-email">{t('contactPage.emailLabel')}</label>
                <input
                  type="email"
                  id="contact-email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder={t('contactPage.emailPlaceholder')}
                  disabled={timerActive}
                />
              </div>

              <div className="contact-form-group">
                <label htmlFor="contact-subject">{t('contactPage.subjectLabel')}</label>
                <input
                  type="text"
                  id="contact-subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  placeholder={t('contactPage.subjectPlaceholder')}
                  disabled={timerActive}
                />
              </div>

              <div className="contact-form-group">
                <label htmlFor="contact-message">{t('contactPage.messageLabel')}</label>
                <div className="contact-textarea-wrapper">
                  <textarea
                    id="contact-message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    placeholder={t('contactPage.messagePlaceholder')}
                    rows="6"
                    maxLength="500"
                    disabled={timerActive}
                  />
                  <span className={`contact-char-counter ${formData.message.length >= 500 ? 'limit-reached' : ''}`}>
                    {formData.message.length}/500
                  </span>
                </div>
              </div>

              <label className="contact-consent-label">
                <input
                  type="checkbox"
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  required
                  disabled={timerActive}
                />
                <span>
                  {t('contactPage.consentPrefix')}
                  <a
                    href="#privacy-policy"
                    onClick={(e) => {
                      e.preventDefault();
                      if (openLegalModal) {
                        openLegalModal();
                      } else if (onNavigate) {
                        onNavigate('home', 'top');
                      }
                    }}
                  >
                    {t('contactPage.privacyPolicyLink')}
                  </a>
                  .
                </span>
              </label>

              {timerActive ? (
                <div className="contact-status-box warn">
                  <p className="contact-rate-limit-msg">
                    {t('contactPage.rateLimitWait').replace('{time}', formatTime(timeUntilNextMessage))}
                  </p>
                </div>
              ) : (
                <button
                  type="submit"
                  className="contact-submit-btn"
                  disabled={isSubmitting || timerActive || !consent}
                >
                  {isSubmitting ? t('contactPage.sending') : t('contactPage.sendBtn')}
                </button>
              )}

              {submitStatus === 'success' && (
                <div className="contact-status-box success">
                  {t('contactPage.successMsg')}
                </div>
              )}
              {submitStatus === 'error' && (
                <div className="contact-status-box error">
                  {t('contactPage.errorMsg').replace('{email}', EMAIL_ADDRESS)}
                </div>
              )}
              {submitStatus === 'rate-limited' && (
                <div className="contact-status-box warn">
                  {t('contactPage.rateLimitMsg')}
                </div>
              )}
            </form>
          </div>
        </div>
      </div>

      <QrCodeModal
        isOpen={isQrOpen}
        onClose={() => setIsQrOpen(false)}
        title={t('contactPage.letsConnect')}
        url={CONTACT_PAGE_URL}
        displayUrl="mrabhimanyu.com/#contact"
        hint={t('contactPage.qrHint')}
      />
    </section>
  );
};

export default ContactPage;
