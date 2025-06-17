// src/components/Footer.jsx
import React from 'react';
import { FaLinkedin, FaGithub, FaInstagram } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-dark text-light pt-5 pb-4">
      <div className="container">
        <div className="row gy-4 justify-content-between align-items-start">
          {/* Left: Brand */}
          <div className="col-lg-4">
            <h4 className="fw-bold text-white mb-2">Simplora</h4>
            <p className="text-light opacity-75 mb-0" style={{ maxWidth: '360px' }}>
              We simplify your CRM, automation, and tech stack—so you can scale faster, with less friction.
            </p>
          </div>

          {/* Middle: Quick Links */}
          <div className="col-lg-4 d-none d-lg-block">
            <h6 className="text-uppercase fw-semibold mb-3">Navigation</h6>
            <ul className="list-unstyled text-light opacity-75 small mb-0">
              <li className="mb-2"><a href="#about" className="text-light text-decoration-none">About</a></li>
              <li className="mb-2"><a href="#services" className="text-light text-decoration-none">Services</a></li>
              <li className="mb-2"><a href="#platforms" className="text-light text-decoration-none">Platforms</a></li>
              <li className="mb-2"><a href="#clients" className="text-light text-decoration-none">Clients</a></li>
              <li><a href="#booking" className="text-light text-decoration-none">Book a Call</a></li>
            </ul>
          </div>

          {/* Right: Social + CTA */}
          <div className="col-lg-4 text-lg-end">
            <h6 className="text-uppercase fw-semibold mb-3">Connect With Us</h6>
            <div className="d-flex justify-content-lg-end gap-3 mb-3">
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="footer-icon">
                <FaLinkedin size={20} />
              </a>
              <a href="https://github.com" target="_blank" rel="noreferrer" className="footer-icon">
                <FaGithub size={20} />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="footer-icon">
                <FaInstagram size={20} />
              </a>
            </div>
            <a href="#booking" className="btn btn-gradient btn-sm px-4 py-2 shadow-sm mt-1">
              Book a Call
            </a>
          </div>
        </div>

        <hr className="border-light opacity-25 my-4" />

        <p className="text-center text-light opacity-50 small mb-0">
          © {new Date().getFullYear()} Simplora. All rights reserved.
        </p>
      </div>

      <style jsx>{`
        .footer-icon {
          color: #bbb;
          transition: color 0.3s ease;
        }

        .footer-icon:hover {
          color: #ffffff;
        }

        .btn-gradient {
          background: linear-gradient(90deg, #3b82f6, #6366f1);
          border: none;
          color: #fff;
          font-weight: 600;
          border-radius: 8px;
        }

        .btn-gradient:hover {
          background: linear-gradient(90deg, #2563eb, #4f46e5);
        }
      `}</style>
    </footer>
  );
};

export default Footer;
