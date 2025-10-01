import React from 'react';
import './Section.css';

const Team = ({ language }) => {
  const content = {
    EN: {
      title: 'TEAM',
      text: 'Led by Mike Arno, our team works globally, combining minimalism with bold innovation.'
    },
    RU: {
      title: 'КОМАНДА',
      text: 'Под руководством Майка Арно наша команда работает по всему миру, соединяя минимализм и смелые инновации.'
    }
  };

  return (
    <section className="section section-light" id="team">
      <h2 className="section-title section-title-dark">{content[language].title}</h2>
      <div className="section-content">
        <p>{content[language].text}</p>
      </div>
    </section>
  );
};

export default Team;