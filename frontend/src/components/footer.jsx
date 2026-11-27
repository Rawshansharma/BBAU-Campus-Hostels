import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="portal-footer">
      <div className="portal-footer-inner">
        <span>Babasaheb Bhimrao Ambedkar University · Hostel Portal</span>
        <Link to="/hostel-registration">Hostel Registration</Link>
      </div>
    </footer>
  );
};

export default Footer;
