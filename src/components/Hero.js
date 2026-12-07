
import React from 'react';
import { useTranslation } from 'react-i18next';
import './Hero.css';

function Hero() {
  const { t } = useTranslation();

  return (
    <section className="hero">
      <div className="hero-content">

        {/* Back Button */}
        <button
          type="button"
          className="hero-back-btn"
          onClick={() => window.history.back()}
          aria-label={t('heroBack')}
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M19 12H5" />
            <path d="M12 19l-7-7 7-7" />
          </svg>
        </button>

        {/* Yacht Title */}
        <h1>{t('heroTitle')}</h1>

        {/* Rating */}
        <div className="hero-rating">
          ★★★★★
        </div>

        {/* Yacht Description */}
        <p>
          {t('heroDescription1')}
          <br />
          {t('heroDescription2')}
        </p>

      </div>
    </section>
  );
}

export default Hero;
