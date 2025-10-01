import React from 'react';
import './Section.css';

const Idea = ({ language }) => {
  const content = {
    EN: {
      title: 'IDEA',
      text: 'Architecture is not only buildings — it is a lifestyle, atmosphere, and future vision.'
    },
    RU: {
      title: 'ИДЕЯ',
      text: 'Архитектура — это не только здания, это образ жизни, атмосфера и видение будущего.'
    }
  };

  return (
    <section className="section section-dark" id="idea">
      <h2 className="section-title">{content[language].title}</h2>
      <div className="section-content">
        <p>{content[language].text}</p>
      </div>
    </section>
  );
};

export default Idea;