import React from "react";
import { Link } from "react-router-dom";
import { Container } from "react-bootstrap";

const Header = () => (
  <header className="portal-header">
    <div className="masthead">
      <Container fluid className="masthead-inner">
        <Link to="/" className="university-mark" aria-label="BBAU Hostel home">
          <span className="mark-monogram">B</span>
          <span className="mark-caption">BBAU</span>
        </Link>
        <div className="masthead-title">
          <p>Babasaheb Bhimrao Ambedkar University</p>
          <h1>Hostel&apos;s</h1>
          <span>Lucknow · Campus Hostel Portal</span>
        </div>
        <div className="masthead-spacer" aria-hidden="true" />
      </Container>
    </div>
    <nav className="top-navigation" aria-label="Main navigation">
      <Container fluid className="top-navigation-inner">
        <Link to="/">Home</Link>
        <Link to="/hostel/about">Campus Hostel</Link>
        <Link to="/hostel/updates">Hostel Updates</Link>
        <Link to="/hostel/wardens">Functionaries &amp; Warden&apos;s</Link>
        <Link className="registration-nav-link" to="/hostel-registration">
          Hostel Registration
        </Link>
      </Container>
    </nav>
  </header>
);

export default Header;
