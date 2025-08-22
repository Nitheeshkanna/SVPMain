import React from "react";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
import "../style/Footer.css";

const Footer: React.FC = () => {
  return (
    <footer className="footer-container">
      <div className="footer-content">
        <h2 className="footer-title">Contact Us</h2>
        <div className="contact-info">
          <p>
            <FaPhoneAlt className="footer-icon phone-icon" />
            <a href="tel:+919626699221">+91 9626699221</a>
          </p>
          <p>
            <FaPhoneAlt className="footer-icon phone-icon" />
            <a href="tel:+919626011556">+91 9626011556</a>
          </p>
          <p>
            <FaEnvelope className="footer-icon email-icon" />
            <a href="mailto:svp1998.cbe@gmail.com">svp1998.cbe@gmail.com</a>
          </p>
          <p>
            <FaMapMarkerAlt className="footer-icon location-icon" />
            7/55-2, Balaji Nagar, Keeranatham (PO), Coimbatore - 641035.
          </p>
        </div>
      </div>

      <div className="footer-map">
        <iframe
          title="Company Location"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3918.249886257744!2d77.00772031480088!3d11.00491699399094!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba859b6bdf20105%3A0xc8da47bc1e0b87b7!2s7%2F55-2%2C%20Balaji%20Nagar%20Rd%2C%20Keeranatham%2C%20Coimbatore%2C%20Tamil%20Nadu%20641035!5e0!3m2!1sen!2sin!4v1692631379730!5m2!1sen!2sin"
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>
    </footer>
  );
};

export default Footer;
