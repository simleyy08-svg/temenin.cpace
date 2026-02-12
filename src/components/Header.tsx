import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import logoImg from '../assets/temenin-logo.png';

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const { t, i18n } = useTranslation();

  const isActive = (path: string) => location.pathname === path;

  const toggleLanguage = () => {
    const nextLang = i18n.language === 'en' ? 'id' : 'en';
    i18n.changeLanguage(nextLang);
  };

  return (
    <header className="header">
      <div className="container">
        <div className="header-left">
          <Link to="/" className="logo">
            <img src={logoImg} alt="Temenin.id Logo" style={{ height: '40px', width: 'auto' }} />
          </Link>

          <nav className={`nav-menu ${isMenuOpen ? 'open' : ''}`}>
            <Link to="/" className={isActive('/') ? 'active' : ''} onClick={() => setIsMenuOpen(false)}>
              {t('nav.playground')}
            </Link>
            <Link to="/talents" className={isActive('/talents') ? 'active' : ''} onClick={() => setIsMenuOpen(false)}>
              {t('nav.companions')}
            </Link>
            <Link to="/about" className={isActive('/about') ? 'active' : ''} onClick={() => setIsMenuOpen(false)}>
              {t('nav.safespace')}
            </Link>
            <Link to="/faq" className={isActive('/faq') ? 'active' : ''} onClick={() => setIsMenuOpen(false)}>
              {t('nav.vibecheck')}
            </Link>
            <Link to="/terms" className={isActive('/terms') ? 'active' : ''} onClick={() => setIsMenuOpen(false)}>
              {t('nav.terms')}
            </Link>


          </nav>
        </div>

        <div className="header-right">
          <div className="search-box">
            <span className="material-symbols-outlined" style={{ color: '#94a3b8', fontSize: '1.25rem' }}>search</span>
            <input type="text" placeholder={t('nav.search_placeholder')} />
          </div>

          <button className="lang-switcher" onClick={toggleLanguage} title="Switch Language">
            <span className="material-symbols-outlined">language</span>
            <span className="lang-text">{i18n.language.toUpperCase().split('-')[0]}</span>
          </button>



          <button className="menu-toggle" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            <span className="material-symbols-outlined">
              {isMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}

export default Header;
