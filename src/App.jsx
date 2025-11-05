import React, { useState } from 'react';
import Hero from './components/Hero';
import Registration from './components/Registration';
import Contact from './components/Contact';
import About from './components/About';
import Hiring from './components/Hiring';

export default function App() {
  const [isRegistrationOpen, setIsRegistrationOpen] = useState(false);

  const openRegistration = () => setIsRegistrationOpen(true);
  const closeRegistration = () => setIsRegistrationOpen(false);

  return (
    <>
      {/* All main sections are rendered here */}
      <Hero openRegistration={openRegistration} />
      <About />
      {/* Pass openRegistration to Hiring */}
      <Hiring openRegistration={openRegistration} />
      <Contact />
      
      {/* The modal is rendered outside, controlled by state */}
      <Registration isOpen={isRegistrationOpen} onClose={closeRegistration} />
    </>
  );
}
