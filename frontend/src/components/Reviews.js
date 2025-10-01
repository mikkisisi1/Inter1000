import React from 'react';
import './Section.css';
import './Reviews.css';

const Reviews = ({ language }) => {
  const content = {
    EN: {
      title: 'REVIEWS',
      reviews: [
        'Working with ARNO BURO was inspiring. Their vision turned our ideas into reality.',
        'Minimalism and beauty in every detail.'
      ]
    },
    RU: {
      title: 'ОТЗЫВЫ',
      reviews: [
        'Работать с ARNO BURO было вдохновляюще. Их видение воплотило наши идеи в реальность.',
        'Минимализм и красота в каждой детали.'
      ]
    }
  };

  return (
    <section className="section section-dark" id="reviews">
      <h2 className="section-title">{content[language].title}</h2>
      <div className="reviews-container">
        {content[language].reviews.map((review, index) => (
          <div key={index} className="review-item">
            <p>"{review}"</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Reviews;