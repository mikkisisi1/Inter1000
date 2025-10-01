import React, { useState, useEffect } from 'react';
import './App.css';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Team from './components/Team';
import Idea from './components/Idea';
import Projects from './components/Projects';
import Reviews from './components/Reviews';
import Contacts from './components/Contacts';
import Footer from './components/Footer';

function App() {
  const [language, setLanguage] = useState('EN');

  useEffect(() => {
    const savedLanguage = localStorage.getItem('arno-language') || 'EN';
    setLanguage(savedLanguage);
  }, []);

  const toggleLanguage = () => {
    const newLanguage = language === 'EN' ? 'RU' : 'EN';
    setLanguage(newLanguage);
    localStorage.setItem('arno-language', newLanguage);
  };

  return (
    <div className="App">
      <Header language={language} toggleLanguage={toggleLanguage} />
      <main>
        <Hero language={language} />
        <About language={language} />
        <Team language={language} />
        <Idea language={language} />
        <Projects language={language} />
        <Reviews language={language} />
        <Contacts language={language} />
      </main>
      <Footer language={language} />
    </div>
  );
}

export default App;