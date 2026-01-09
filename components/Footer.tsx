"use client";

import "@/styles/Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-left">
          <p className="footer-name">Sreesriya Desaraju</p>
          <p className="footer-title">Creative Full Stack engineer</p>
        </div>
        <div className="footer-center">
          <div className="footer-links">
            <a href="https://www.linkedin.com/in/sreesriya-desaraju-7399a9257" target="_blank" rel="noopener noreferrer" className="footer-link">
              LinkedIn
            </a>
            <span className="footer-separator">,</span>
            <a href="https://github.com/Sriyadesaraju" target="_blank" rel="noopener noreferrer" className="footer-link">
              Github
            </a>
            <a href="/docs/SriyaResume.pdf" target="_blank" rel="noopener noreferrer" className="footer-link">
              Resume
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
}

export default Footer;

