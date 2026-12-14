import { useEffect, useState } from 'react';
import { LuArrowLeft, LuHouse, LuTriangleAlert } from 'react-icons/lu';
import { useLanguage } from '../context/LanguageContext';
import './ErrorPage.css';

const REDIRECT_SECONDS = 8;

const ErrorPage = ({ code = '404', onNavigate, lastPage }) => {
  const { t } = useLanguage();
  const [secondsLeft, setSecondsLeft] = useState(REDIRECT_SECONDS);

  const hasPreviousPage = Boolean(lastPage && lastPage !== 'error');
  const errorKey = ['403', '404', '500', '503'].includes(String(code)) ? String(code) : '404';

  const handleGoBack = () => {
    if (hasPreviousPage && onNavigate) {
      onNavigate(lastPage);
      return;
    }
    if (onNavigate) {
      onNavigate('home');
    } else {
      window.location.href = '/';
    }
  };

  const handleGoHome = () => {
    if (onNavigate) {
      onNavigate('home');
    } else {
      window.location.href = '/';
    }
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          if (hasPreviousPage && onNavigate) {
            onNavigate(lastPage);
          } else if (onNavigate) {
            onNavigate('home');
          } else {
            window.location.href = '/';
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [hasPreviousPage, lastPage, onNavigate]);

  const redirectMessage = (hasPreviousPage
    ? t('errorPages.redirectingBack')
    : t('errorPages.redirectingHome')
  ).replace('{seconds}', String(secondsLeft));

  return (
    <main className="error-page">
      <div className="error-card">
        <div className="error-badge">
          <LuTriangleAlert size={16} aria-hidden="true" />
          <span>HTTP {errorKey}</span>
        </div>

        <h1 className="error-code">{errorKey}</h1>
        <h2 className="error-title">{t(`errorPages.title${errorKey}`)}</h2>
        <p className="error-desc">{t(`errorPages.desc${errorKey}`)}</p>

        <p className="error-countdown">{redirectMessage}</p>

        <div className="error-actions">
          {hasPreviousPage && (
            <button type="button" className="error-btn-secondary" onClick={handleGoBack}>
              <LuArrowLeft size={16} aria-hidden="true" />
              <span>{t('errorPages.goBack')}</span>
            </button>
          )}
          <button type="button" className="error-btn-primary" onClick={handleGoHome}>
            <LuHouse size={16} aria-hidden="true" />
            <span>{t('errorPages.goHome')}</span>
          </button>
        </div>
      </div>
    </main>
  );
};

export default ErrorPage;
