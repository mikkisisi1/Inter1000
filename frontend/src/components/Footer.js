import React from 'react';
import './Footer.css';

const Footer = ({ language }) => {
  const content = {
    EN: {
      copyright: '© 2025 ARNO BURO ARCHITECTURE. All rights reserved.',
      tagline: 'FUTURE-ORIENTED DESIGN'
    },
    RU: {
      copyright: '© 2025 ARNO BURO ARCHITECTURE. Все права защищены.',
      tagline: 'ДИЗАЙН БУДУЩЕГО'
    }
  };

  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-logo">
          <h3>ARNO BURO ARCHITECTURE</h3>
          <p>{content[language].tagline}</p>
        </div>
        <div className="footer-copyright">
          <p>{content[language].copyright}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;