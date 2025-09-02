import React from 'react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import ConsultationForm from './components/ConsultationForm';
import Quotes from './components/Quotes';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';

function App() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        <div id="home">
          <Hero />
        </div>
        <About />
        <Services />
        <ConsultationForm />
        <Quotes />
        <Testimonials />
        <Contact />
      </main>
    </div>
  );
}

export default App;