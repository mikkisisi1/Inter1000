import React, { useState } from 'react';
import './Section.css';
import './Contacts.css';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';

const Contacts = ({ language }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const content = {
    EN: {
      title: 'CONTACTS',
      namePlaceholder: 'Name',
      emailPlaceholder: 'Email',
      messagePlaceholder: 'Message',
      sendButton: 'Send',
      successMessage: 'Message sent successfully!',
      whatsapp: 'WhatsApp'
    },
    RU: {
      title: 'КОНТАКТЫ',
      namePlaceholder: 'Имя',
      emailPlaceholder: 'Email',
      messagePlaceholder: 'Сообщение',
      sendButton: 'Отправить',
      successMessage: 'Сообщение успешно отправлено!',
      whatsapp: 'WhatsApp'
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Mock form submission
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: '', email: '', message: '' });
    }, 3000);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section className="section section-light" id="contacts">
      <h2 className="section-title section-title-dark">{content[language].title}</h2>
      
      <div className="contacts-container">
        <div className="contact-info">
          <div className="contact-item">
            <strong>Email:</strong>
            <a href="mailto:lepigeon.bali@gmail.com" className="contact-link">lepigeon.bali@gmail.com</a>
          </div>
          <div className="contact-item">
            <strong>{content[language].whatsapp}:</strong>
            <a href="https://wa.me/6282145499038" target="_blank" rel="noopener noreferrer" className="contact-link">+6282145499038</a>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          {isSubmitted ? (
            <div className="success-message">
              <p>{content[language].successMessage}</p>
            </div>
          ) : (
            <>
              <Input
                type="text"
                name="name"
                placeholder={content[language].namePlaceholder}
                value={formData.name}
                onChange={handleChange}
                required
                className="form-input"
              />
              <Input
                type="email"
                name="email"
                placeholder={content[language].emailPlaceholder}
                value={formData.email}
                onChange={handleChange}
                required
                className="form-input"
              />
              <Textarea
                name="message"
                placeholder={content[language].messagePlaceholder}
                value={formData.message}
                onChange={handleChange}
                required
                className="form-textarea"
                rows={6}
              />
              <Button type="submit" className="submit-btn">
                {content[language].sendButton}
              </Button>
            </>
          )}
        </form>
      </div>
    </section>
  );
};

export default Contacts;