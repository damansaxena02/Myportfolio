// src/App.jsx
import React, { useEffect } from 'react';
import { motion } from 'framer-motion';

import './App.css';
import Hero from './components/Hero';
import About from './components/about';
import Header from './components/Header';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Certifications from './components/Certifications';
import Contact from './components/contect';


function App() {
  // Smooth scroll to section when clicking on navigation
  useEffect(() => {
    const handleNavLinkClick = (e) => {
      const navLinks = document.querySelectorAll('nav a');
      navLinks.forEach(link => {
        if (link === e.target) {
          e.preventDefault();
          const targetId = link.getAttribute('href').substring(1);
          const targetSection = document.getElementById(targetId);
          if (targetSection) {
            window.scrollTo({
              top: targetSection.offsetTop - 80,
              behavior: 'smooth'
            });
          }
        }
      });
    };

    const navLinks = document.querySelectorAll('nav a');
    navLinks.forEach(link => {
      link.addEventListener('click', handleNavLinkClick);
    });

    return () => {
      navLinks.forEach(link => {
        link.removeEventListener('click', handleNavLinkClick);
      });
    };
  }, []);

  return (
    <div className="App">
     
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      > <Header />
        <Hero />
        <Skills id="skills" />
       <Experience id="experience" />
        <About id="about" />
       < Projects id="projects" />
       <Certifications id="certifications" />
       <Contact id="contact" />
      </motion.div>
    </div>
  );
}

export default App;