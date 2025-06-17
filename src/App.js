// src/App.js
import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

import NavBar from './components/NavBar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Clients from './components/Clients';
import Booking from './components/Booking';
import Footer from './components/Footer';

const App = () => {
  return (
    <div className="bg-light text-dark">
      <NavBar />
      <Hero />
      <About />
      <Services />
      <Clients />
      <Booking />
      <Footer />
    </div>
  );
};

export default App;
