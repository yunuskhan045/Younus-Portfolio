import React from 'react';
import { Mail } from 'lucide-react';

const Github = (props) => (
  <svg
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth="2"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={props.className}
    style={props.style}
    width={props.size || 20}
    height={props.size || 20}
  >
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
  </svg>
);

const Linkedin = (props) => (
  <svg
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth="2"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={props.className}
    style={props.style}
    width={props.size || 20}
    height={props.size || 20}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const Footer = () => {
  const handleScrollToTop = (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <footer className="footer-wrapper">
      <div className="container">
        <div className="footer-divider" />
        
        <div className="footer-content">
          <div className="footer-left">
            <a href="#home" onClick={handleScrollToTop} className="footer-logo" data-hover="true">
              <span>YOUNUS</span> KHAN
            </a>
            <p className="footer-role">Full-Stack Developer</p>
          </div>

          <div className="footer-right">
            <div className="footer-socials">
              <a 
                href="mailto:younuskhan.tech26@gmail.com" 
                className="footer-social-link brand-email" 
                aria-label="Email"
                data-hover="true"
              >
                <Mail size={18} />
              </a>
              <a 
                href="https://linkedin.com/in/younus-khan-613594400" 
                target="_blank" 
                rel="noreferrer" 
                className="footer-social-link brand-linkedin" 
                aria-label="LinkedIn"
                data-hover="true"
              >
                <Linkedin size={18} />
              </a>
              <a 
                href="https://github.com/yunuskhan045" 
                target="_blank" 
                rel="noreferrer" 
                className="footer-social-link brand-github" 
                aria-label="GitHub"
                data-hover="true"
              >
                <Github size={18} />
              </a>
            </div>
            <p className="footer-copyright">
              &copy; {new Date().getFullYear()} Younus Khan. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
