import React from 'react';
import './Header.css';

const Header = ({ language, toggleLanguage }) => {
  const mikeArnoImage = "https://customer-assets.emergentagent.com/job_1e96361e-4521-43b8-abdc-3e1c6be8436b/artifacts/g9r0xkhe_Screenshot_20251001-112135.jpg";

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const menuItems = {
    EN: ['ABOUT', 'TEAM', 'IDEA', 'PROJECTS', 'REVIEWS', 'CONTACTS'],
    RU: ['О НАС', 'КОМАНДА', 'ИДЕЯ', 'ПРОЕКТЫ', 'ОТЗЫВЫ', 'КОНТАКТЫ']
  };

  const sectionIds = ['about', 'team', 'idea', 'projects', 'reviews', 'contacts'];

  return (
    <header className="header">
      <div className="header-content">
        <div className="header-left">
          <div className="logo-section">
            <div className="mike-photo">
              <img src={mikeArnoImage} alt="Mike Arno" />
            </div>
            <h1 className="logo">ARNO BURO ARCHITECTURE</h1>
          </div>
        </div>
        
        <nav className="header-nav">
          {menuItems[language].map((item, index) => (
            <button
              key={item}
              className="nav-item"
              onClick={() => scrollToSection(sectionIds[index])}
            >
              {item}
            </button>
          ))}
        </nav>
        
        <div className="language-switcher">
          <button 
            className={`lang-btn ${language === 'EN' ? 'active' : ''}`}
            onClick={() => language === 'RU' && toggleLanguage()}
          >
            EN
          </button>
          <span className="lang-separator">|</span>
          <button 
            className={`lang-btn ${language === 'RU' ? 'active' : ''}`}
            onClick={() => language === 'EN' && toggleLanguage()}
          >
            RU
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;