import React from 'react';

function SocialSidebar() {
  return (
    <div className="social-sidebar">
      <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="Facebook">
        <i className="fab fa-facebook-f"></i>
      </a>
      <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="Twitter">
        <i className="fab fa-x-twitter"></i>
      </a>
      <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="Instagram">
        <i className="fab fa-instagram"></i>
      </a>
      <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="YouTube">
        <i className="fab fa-youtube"></i>
      </a>
    </div>
  );
}

export default SocialSidebar;
