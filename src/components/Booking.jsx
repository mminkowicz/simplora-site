// src/components/Booking.jsx
import React, { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Booking = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    gsap.fromTo(
      sectionRef.current,
      { opacity: 0, y: 60 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 90%',
          once: true,
        },
      }
    );
  }, []);

  return (
    <section
      ref={sectionRef}
      id="booking"
      className="bg-light text-center py-6"
    >
      <div className="container py-5 px-3">
        <h2 className="fw-bold text-primary mb-3" style={{ fontSize: '2.25rem' }}>
          Book a Free Intro Call
        </h2>
        <div
          className="mx-auto mb-4"
          style={{
            height: '3px',
            width: '80px',
            background: '#3b82f6',
            borderRadius: '2px',
          }}
        />
        <p className="text-muted mx-auto mb-5" style={{ maxWidth: '640px', fontSize: '1.1rem' }}>
          Let’s chat about your business needs and see how Simplora can help optimize your systems and simplify your tech stack.
        </p>
        <a
          href="https://calendar.google.com/calendar/appointments/schedules/AcZssZ0nKP6Il-6Uc-eZzq2QhEnUVisQsTBxAYwWPhaaPsMhEJQYzZIxy0Od4ex36yk1AvwSLKr49cFY?gv=true"
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-primary btn-lg px-5 py-3 fw-semibold shadow"
          style={{
            borderRadius: '12px',
            background: 'linear-gradient(90deg, #3b82f6, #6366f1)',
            border: 'none',
            color: '#fff',
            transition: 'all 0.3s ease',
          }}
        >
          Schedule Now
        </a>
      </div>
    </section>
  );
};

export default Booking;
