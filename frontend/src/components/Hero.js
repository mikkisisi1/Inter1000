import React from 'react';
import './Hero.css';

const Hero = ({ language }) => {
  const content = {
    EN: {
      title: 'ARCHITECTURE OF THE FUTURE'
    },
    RU: {
      title: 'АРХИТЕКТУРА БУДУЩЕГО'
    }
  };

  return (
    <section className="hero" id="hero">
      <div className="hero-overlay">
        <h1 className="hero-title fade-in-up">
          {content[language].title}
        </h1>
      </div>
    </section>
  );
};

export default Hero;