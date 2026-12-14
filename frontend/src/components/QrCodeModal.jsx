import { useEffect } from 'react';
import { LuX } from 'react-icons/lu';
import { QRCodeSVG } from 'qrcode.react';
import './QrCodeModal.css';

const QrCodeModal = ({ isOpen, onClose, title, url, displayUrl, hint }) => {
  useEffect(() => {
    if (!isOpen) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="qr-modal-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="qr-modal-title"
    >
      <div className="qr-modal" onClick={(e) => e.stopPropagation()}>
        <div className="qr-modal-header">
          <h4 id="qr-modal-title">{title}</h4>
          <button
            type="button"
            className="qr-modal-close"
            onClick={onClose}
            aria-label="Close QR code"
          >
            <LuX size={18} aria-hidden="true" />
          </button>
        </div>
        <div className="qr-modal-code-box">
          <QRCodeSVG
            value={url}
            size={200}
            level="M"
            bgColor="#ffffff"
            fgColor="#0f172a"
          />
        </div>
        {displayUrl && <p className="qr-modal-url">{displayUrl}</p>}
        {hint && <p className="qr-modal-hint">{hint}</p>}
      </div>
    </div>
  );
};

export default QrCodeModal;
