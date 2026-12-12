import { useState, useEffect, useRef } from 'react';
import { useLanguage } from '../context/LanguageContext';

const SocialSidebar = () => {
  const { t } = useLanguage();
  const [isPlaying, setIsPlaying] = useState(true);
  const [isCloudVisible, setIsCloudVisible] = useState(true);
  const cycleTimeoutRef = useRef(null);

  useEffect(() => {
    const video = document.querySelector('.video-bg');
    if (video) {
      requestAnimationFrame(() => {
        setIsPlaying(!video.paused);
      });
      const handlePlay = () => setIsPlaying(true);
      const handlePause = () => setIsPlaying(false);
      video.addEventListener('play', handlePlay);
      video.addEventListener('pause', handlePause);
      return () => {
        video.removeEventListener('play', handlePlay);
        video.removeEventListener('pause', handlePause);
      };
    }
  }, []);

  useEffect(() => {
    const footer = document.querySelector('.site-footer');
    const sidebars = document.querySelectorAll('.social-sidebar');
    if (!footer || sidebars.length === 0) return undefined;

    let frameId = null;

    const updateFooterLift = () => {
      frameId = null;
      const isDesktop = window.matchMedia('(min-width: 1025px)').matches;
      const footerLift = isDesktop
        ? Math.max(0, window.innerHeight - footer.getBoundingClientRect().top)
        : 0;

      sidebars.forEach((sidebar) => {
        sidebar.style.setProperty('--footer-lift', `${-footerLift}px`);
      });
    };

    const scheduleFooterLift = () => {
      if (frameId === null) frameId = requestAnimationFrame(updateFooterLift);
    };

    updateFooterLift();
    window.addEventListener('scroll', scheduleFooterLift, { passive: true });
    window.addEventListener('resize', scheduleFooterLift);

    return () => {
      window.removeEventListener('scroll', scheduleFooterLift);
      window.removeEventListener('resize', scheduleFooterLift);
      if (frameId !== null) cancelAnimationFrame(frameId);
    };
  }, []);

  // 10 seconds visible, 20 seconds vanished recurring cycle
  useEffect(() => {
    let active = true;

    const runTimerCycle = (showing) => {
      const duration = showing ? 10000 : 20000;
      cycleTimeoutRef.current = setTimeout(() => {
        if (!active) return;
        setIsCloudVisible(!showing);
        runTimerCycle(!showing);
      }, duration);
    };

    runTimerCycle(true); // start with 10s visible

    return () => {
      active = false;
      if (cycleTimeoutRef.current) clearTimeout(cycleTimeoutRef.current);
    };
  }, []);

  const toggleVideo = () => {
    const video = document.querySelector('.video-bg');
    if (video) {
      if (video.paused) {
        video.play().then(() => setIsPlaying(true)).catch(() => {});
      } else {
        video.pause();
        setIsPlaying(false);
      }
      // Re-trigger cloud briefly so user sees the new state
      setIsCloudVisible(true);
      if (cycleTimeoutRef.current) clearTimeout(cycleTimeoutRef.current);
      cycleTimeoutRef.current = setTimeout(() => {
        setIsCloudVisible(false);
      }, 10000);
    }
  };

  return (
    <>
      <div className="social-sidebar left">
        <div className="social-icons">
          <a href="https://github.com/mrAbhimanyuVishwakarma" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"></path></svg>
          </a>
          <a href="https://www.linkedin.com/in/mrabhimanyu/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"></path></svg>
          </a>
        </div>
        <div className="vertical-line"></div>
        <div className="video-toggle-wrapper">
          <div 
            className={`video-cloud-bubble ${isCloudVisible ? 'visible' : 'hidden'}`} 
            aria-hidden={!isCloudVisible}
          >
            <span className="cloud-icon" aria-hidden="true">☁️</span>
            <span className="cloud-text">
              {isPlaying ? t('sidebar.pauseBgVideo') : t('sidebar.playBgVideo')}
            </span>
          </div>
          <button 
            className="video-toggle-btn" 
            onClick={toggleVideo} 
            aria-pressed={isPlaying}
            aria-label={isPlaying ? t('sidebar.pauseAria') : t('sidebar.playAria')}
          >
            {isPlaying ? (
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>
            ) : (
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>
            )}
          </button>
        </div>
      </div>

      <div className="social-sidebar right">
        <div className="email-wrapper">
          <a href="mailto:abhimanyuvishwakarma9228@gmail.com">abhimanyuvishwakarma9228@gmail.com</a>
        </div>
        <div className="vertical-line"></div>
      </div>
    </>
  );
};

export default SocialSidebar;
