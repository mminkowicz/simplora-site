// src/components/NavBar.jsx
import React from 'react';
import { Navbar, Nav, Container } from 'react-bootstrap';
import PropTypes from 'prop-types'; // For prop type validation

// Define navigation links as an array for easier management
const NAV_LINKS = [
  { href: '#about', text: 'About' },
  { href: '#services', text: 'Services' },
  { href: '#platforms', text: 'Platforms' },
  { href: '#clients', text: 'Clients' },
];

const NavBar = ({ logoSrc = '/logo544.png', logoAlt = 'Simplora Logo' }) => {
  return (
    <Navbar
      expand="lg"
      fixed="top"
      className="navbar-custom shadow-sm py-3 bg-white"
    >
      <Container>
        {/* Brand Logo */}
        <Navbar.Brand href="#hero" className="d-flex align-items-center">
          <img
            src={logoSrc}
            alt={logoAlt}
            style={{ height: '60px', objectFit: 'contain' }} // Increased height for better visibility
          />
        </Navbar.Brand>

        {/* Navbar Toggler for mobile */}
        <Navbar.Toggle aria-controls="main-navbar-nav" />

        {/* Collapsible Navigation Links */}
        <Navbar.Collapse id="main-navbar-nav">
          <Nav className="ms-auto align-items-center gap-3">
            {NAV_LINKS.map((link) => (
              <Nav.Link key={link.href} href={link.href} className="nav-link-custom">
                {link.text}
              </Nav.Link>
            ))}

            {/* Call to Action Button */}
            <Nav.Link
              href="#booking"
              className="btn btn-primary btn-gradient text-white px-4 py-2"
              style={{ borderRadius: '0.5rem' }} // Consider moving this to CSS if used elsewhere
            >
              Book a Call
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>

      {/* Custom Styles using a <style> tag within the component.
          For a larger application, consider moving these to a dedicated CSS file (e.g., NavBar.css)
          and importing it. This 'jsx' style attribute implies a custom setup like styled-jsx
          or a similar CSS-in-JS solution, or it might just be a comment.
          If you're using plain CSS, remove `jsx`.
      */}
      <style>{`
        .navbar-custom {
          z-index: 1030; /* Ensure navbar stays on top, standard Bootstrap z-index for fixed-top */
        }

        .nav-link-custom {
          font-weight: 500;
          padding: 0.5rem 1rem;
          color: #333; /* Darker text for better contrast */
          transition: all 0.3s ease;
        }

        .nav-link-custom:hover,
        .nav-link-custom:focus { /* Add focus state for accessibility */
          color: #6366f1; /* Tailwind's indigo-500 */
          text-decoration: none;
        }

        .btn-gradient {
          background: linear-gradient(90deg, #6366f1, #3b82f6); /* Tailwind's indigo-500 to blue-500 */
          border: none;
        }

        .btn-gradient:hover,
        .btn-gradient:focus { /* Add focus state */
          background: linear-gradient(90deg, #4f46e5, #2563eb); /* Slightly darker on hover/focus */
        }
      `}</style>
    </Navbar>
  );
};

// PropTypes for better component usage and debugging
NavBar.propTypes = {
  logoSrc: PropTypes.string,
  logoAlt: PropTypes.string,
};

export default NavBar;