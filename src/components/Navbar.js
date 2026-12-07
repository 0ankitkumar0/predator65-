
import React from 'react';
import './Navbar.css';
import { useTranslation } from 'react-i18next';

function Navbar() {
  const { t, i18n } = useTranslation();

  return (
    <nav className="navbar">

      {/* Website Logo */}
      <div className="nav-logo">
        <img
          src="/images/logo-light.png"
          alt="Boating Beans Logo"
          className="navbar-logo-img"
        />
      </div>

      {/* Navigation Links */}
      <div className="nav-links">
        <a href="#destinations">{t('destinations')}</a>
        <a href="#tours">{t('tours')}</a>
        <a href="#stories">{t('stories')}</a>
        <a href="#operators">{t('operators')}</a>
      </div>

      {/* Authentication Buttons */}
      <div className="nav-auth">
        <button type="button" className="login-btn">
          {t('login')}
        </button>

        <button type="button" className="signup-btn">
          {t('signup')}
        </button>

        {/* Language Dropdown */}
        <select
          className="language-select"
          value={i18n.language}
          onChange={(e) => i18n.changeLanguage(e.target.value)}
          aria-label={t('language')}
        >
          <option value="en">{t('english')}</option>
          <option value="es">{t('spanish')}</option>
        </select>
      </div>

    </nav>
  );
}

export default Navbar;
