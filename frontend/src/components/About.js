import React from 'react';
import './Section.css';

const About = ({ language }) => {
  const content = {
    EN: {
      title: 'ABOUT',
      text: 'ARNO BURO ARCHITECTURE is a studio dedicated to future-oriented, sustainable, and human-centered design. Each project combines functionality, aesthetics, and emotional impact.'
    },
    RU: {
      title: 'О НАС',
      text: 'ARNO BURO ARCHITECTURE — это студия, создающая архитектуру будущего, ориентированную на человека и устойчивое развитие. Каждый проект объединяет функциональность, эстетику и эмоциональное восприятие.'
    }
  };

  return (
    <section className="section section-dark" id="about">
      <h2 className="section-title">{content[language].title}</h2>
      <div className="section-content">
        <p>{content[language].text}</p>
      </div>
    </section>
  );
};

export default About;