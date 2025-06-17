// src/components/About.jsx
import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import '../assets/styles.css';

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const aboutRef = useRef(null);

  useEffect(() => {
    gsap.fromTo(
      aboutRef.current,
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: aboutRef.current,
          start: 'top 80%',
          toggleActions: 'play none none none',
        },
      }
    );
  }, []);

  return (
    <section id="about" ref={aboutRef} className="py-5 bg-white text-center">
      <div className="container px-3" style={{ maxWidth: '880px' }}>
        <h2 className="fw-bold text-primary mb-2" style={{ fontSize: '2.5rem' }}>
          About Simplora
        </h2>
        <div
          className="mx-auto mb-4"
          style={{
            width: '90px',
            height: '4px',
            backgroundColor: '#3b82f6',
            borderRadius: '2px',
          }}
        />
        <p className="text-muted fs-5 mb-4">
          We simplify your systems so you can focus on scaling your business.
        </p>
        <div className="text-start text-muted" style={{ fontSize: '1.1rem', lineHeight: '1.9' }}>
          <p>
            At Simplora, we specialize in making complex systems feel simple. From CRMs to custom automations, our goal is to help your operations flow smoothly, save time, and scale with confidence.
          </p>
          <p className="mt-4">
            Whether you're a startup looking to implement your first system or an established team seeking better automation, we bring clarity, structure, and action to your business processes — without the overwhelm.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
