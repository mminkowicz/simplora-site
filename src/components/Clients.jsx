import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import '../assets/styles.css';

import agudah from '../assets/Clients/agudah.png';
import chabadMiami from '../assets/Clients/chabad-miami.png';
import ecomDiversify from '../assets/Clients/ecom-diversify.png';
import forwardPPC from '../assets/Clients/forward-ppc.png';
import machane from '../assets/Clients/machane-israel.png';

gsap.registerPlugin(ScrollTrigger);

const Clients = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const logos = sectionRef.current.querySelectorAll('.client-logo');
    gsap.fromTo(
      logos,
      { opacity: 0, y: 20 },
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        stagger: 0.15,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 85%',
          toggleActions: 'play none none none',
        },
      }
    );
  }, []);

  return (
    <section id="clients" className="clients-section py-5" ref={sectionRef}>
      <div className="container text-center">
        <h2 className="display-6 fw-bold text-primary mb-3">
          Our Clients
        </h2>
        <div className="underline mb-4 mx-auto" style={{ width: '100px', height: '4px', background: '#3b82f6', borderRadius: '2px' }}></div>
        <div className="clients-logos d-flex flex-wrap justify-content-center align-items-center gap-5 px-4">
          <img src={agudah} alt="Agudah Israel" className="client-logo" />
          <img src={chabadMiami} alt="Chabad of Miami" className="client-logo" />
          <img src={ecomDiversify} alt="Ecom Diversify" className="client-logo" />
          <img src={forwardPPC} alt="Forward PPC" className="client-logo" />
          <img src={machane} alt="Machane Yisrael" className="client-logo" />
        </div>
      </div>

      <style jsx>{`
  .clients-section {
    background-color: #f9fafb;
  }

  .client-logo {
    height: 100px; /* Increased from 60px */
    max-width: 200px;
    object-fit: contain;
    filter: grayscale(100%);
    opacity: 0.85;
    transition: all 0.3s ease;
  }

  .client-logo:hover {
    filter: grayscale(0%);
    opacity: 1;
    transform: scale(1.05);
  }

  @media (max-width: 768px) {
    .client-logo {
      height: 80px;
      max-width: 160px;
    }
  }
`}</style>
    </section>
  );
};

export default Clients;
