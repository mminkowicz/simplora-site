// src/components/Hero.jsx
import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import salesforce from '../assets/platforms/Salesforce Logo.jpeg';
import hubspot from '../assets/platforms/hubspot.png';
import clickup from '../assets/platforms/clickup.png';
import monday from '../assets/platforms/monday.png';
import zapier from '../assets/platforms/zapier.png';

gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
  const heroRef = useRef(null);

  useEffect(() => {
    gsap.fromTo(
      heroRef.current,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top 80%',
        },
      }
    );
  }, []);

  return (
    <section
      id="hero"
      ref={heroRef}
      className="min-vh-100 d-flex align-items-center justify-content-center text-center text-lg-start bg-light px-3 py-5"
      style={{
        background: 'linear-gradient(135deg, #e3f2fd 0%, #bbdefb 100%)',
      }}
    >
      <div className="container">
        <div className="row align-items-center justify-content-center">
          {/* Left: Text */}
          <div className="col-lg-6 mb-5 mb-lg-0">
            <h1 className="display-4 fw-bold text-primary mb-4">
              Simplify your business systems
            </h1>
            <p className="lead text-secondary mb-4">
              We handle your management, customization, integration, and implementation — so you can focus on growth.
            </p>
            <a href="#services" className="btn btn-primary btn-lg shadow-sm">
              Explore Services
            </a>
          </div>

          {/* Right: Logos */}
          <div className="col-lg-6 d-flex justify-content-center">
            <div className="logo-grid">
              <div className="logo-item"><img src={salesforce} alt="Salesforce" /></div>
              <div className="logo-item"><img src={hubspot} alt="HubSpot" /></div>
              <div className="logo-item"><img src={clickup} alt="ClickUp" /></div>
              <div className="logo-item"><img src={monday} alt="Monday" /></div>
              <div className="logo-item"><img src={zapier} alt="Zapier" /></div>
            </div>
          </div>
        </div>
      </div>

      {/* Styles */}
      <style jsx>{`
        .logo-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(100px, 1fr));
          gap: 24px;
          max-width: 400px;
          width: 100%;
        }

        .logo-item {
          background: white;
          border-radius: 12px;
          padding: 16px;
          box-shadow: 0 8px 20px rgba(0, 0, 0, 0.08);
          display: flex;
          justify-content: center;
          align-items: center;
          height: 96px;
        }

        .logo-item img {
  max-width: 100%;
  max-height: 72px;
  object-fit: contain;
}

        @media (max-width: 768px) {
          .logo-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 16px;
          }
        }
      `}</style>
    </section>
  );
};

export default Hero;
