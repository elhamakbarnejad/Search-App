import React from "react";

export default function Footer() {
  return (
    <div className="footer-container">
      <div className="footer-column-ul">
        <h2 className="footer-column-title">Company</h2>
        <p className="footer-column-li">About Us</p>
        <p className="footer-column-li">Careers</p>
        <p className="footer-column-li">Community Impact</p>
      </div>
      <div className="footer-column-ul">
        <h2 className="footer-column-title">Services</h2>
        <p className="footer-column-li">Digital Marketing Services</p>
        <p className="footer-column-li">SEO Services</p>
        <p className="footer-column-li">PPC Services</p>
      </div>
      <div className="footer-column-ul">
        <h2 className="footer-column-title">Tools</h2>
        <p className="footer-column-li">Color Picker</p>
        <p className="footer-column-li">Conversion Rate Calculator</p>
        <p className="footer-column-li">Emoji Cheat Sheet</p>
      </div>
      <div className="footer-column-ul">
        <h2 className="footer-column-title">Knowledgebase</h2>
        <p className="footer-column-li">Amazon</p>
        <p className="footer-column-li">Web Design</p>
        <p className="footer-column-li">Social Media</p>
      </div>
    </div>
  );
}
