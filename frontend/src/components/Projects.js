import React from 'react';
import './Section.css';
import './Projects.css';

const Projects = ({ language }) => {
  const content = {
    EN: {
      title: 'PROJECTS',
      text: 'From private residences to large-scale urban projects, each design reflects clarity, precision, and timelessness.'
    },
    RU: {
      title: 'ПРОЕКТЫ',
      text: 'От частных резиденций до масштабных городских проектов — каждый дизайн отражает ясность, точность и вечность.'
    }
  };

  const projectImages = [
    "https://customer-assets.emergentagent.com/job_1e96361e-4521-43b8-abdc-3e1c6be8436b/artifacts/p8bm7k0w_Screenshot_20251001-124236.jpg",
    "https://customer-assets.emergentagent.com/job_1e96361e-4521-43b8-abdc-3e1c6be8436b/artifacts/g2xahgzz_Screenshot_20251001-124219.jpg",
    "https://customer-assets.emergentagent.com/job_1e96361e-4521-43b8-abdc-3e1c6be8436b/artifacts/jq398d8j_Screenshot_20251001-124329.jpg"
  ];

  return (
    <section className="section section-light" id="projects">
      <h2 className="section-title section-title-dark">{content[language].title}</h2>
      <div className="section-content">
        <p>{content[language].text}</p>
      </div>
      <div className="projects-gallery">
        {projectImages.map((image, index) => (
          <div key={index} className="project-image">
            <img src={image} alt={`Project ${index + 1}`} />
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;