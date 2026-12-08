import { useEffect } from 'react';
import { LuX, LuShieldCheck, LuScale } from 'react-icons/lu';
import { useLanguage } from '../context/LanguageContext';
import './LegalModal.css';

const LegalModal = ({ isOpen, onClose }) => {
  const { t } = useLanguage();
  // Close modal on Escape key press
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // Lock body and root scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      document.documentElement.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      className={`legal-modal-backdrop ${isOpen ? 'open' : ''}`}
      onClick={onClose}
      onWheel={(e) => e.stopPropagation()}
      onTouchMove={(e) => e.stopPropagation()}
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
    >
      <div className="legal-modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="legal-modal-header">
          <h2 id="legal-modal-title" className="legal-modal-title">
            <LuShieldCheck size={22} />
            {t('legal.title')}
          </h2>
          <button
            type="button"
            className="legal-modal-close"
            onClick={onClose}
            aria-label="Close legal modal"
          >
            <LuX size={18} />
          </button>
        </div>

        <div className="legal-modal-body">
          {/* Section 1: Legal Notice & Terms */}
          <div className="legal-section">
            <div className="legal-section-header">
              <LuScale size={18} />
              <span>{t('legal.termsTitle')}</span>
            </div>
            <p>
              <strong>{t('legal.copyrightBold')}</strong> {t('legal.copyrightText')}
            </p>
            <p>
              <strong>{t('legal.ipBold')}</strong> {t('legal.ipText')}
            </p>
            <p>
              <strong>{t('legal.demoBold')}</strong> {t('legal.demoText')}
            </p>
          </div>

          {/* Section 2: Privacy Policy */}
          <div className="legal-section">
            <div className="legal-section-header">
              <LuShieldCheck size={18} />
              <span>{t('legal.privacyTitle')}</span>
            </div>
            <p>
              <strong>{t('legal.cookiesBold')}</strong> {t('legal.cookiesText')}
            </p>
            <p>
              <strong>{t('legal.storageBold')}</strong> {t('legal.storageText')}
            </p>
            <p>
              <strong>{t('legal.commBold')}</strong> {t('legal.commText')}
            </p>
            <p>
              <strong>{t('legal.linksBold')}</strong> {t('legal.linksText')}
            </p>
          </div>
        </div>

        <div className="legal-modal-footer">
          <button type="button" className="legal-modal-btn" onClick={onClose}>
            {t('legal.understood')}
          </button>
        </div>
      </div>
    </div>
  );
};

export default LegalModal;
