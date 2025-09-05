import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import ProjectSlider from './components/ProjectSlider';
import './App.css';
import  Footer  from './components/Footer';
import Services from './components/Services';
import ContactForm from './pages/ContactForm'; // Import the ContactForm component
import ScrollDownButton from './components/ScrollDownButton'; // Import the ScrollDownButton component

function App() {
  return (
    <div className="App">
      <Header />
      <Hero />
      <About />
      <ProjectSlider />
      <Services />
      <ContactForm /> {/* Render the ContactForm component */}
      <Footer/>
      <ScrollDownButton />
    </div>
  );
}

export default App;
