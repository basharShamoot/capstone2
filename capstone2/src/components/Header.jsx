import React from 'react';
export default function Header() {
  return (
    <header className="site-header">
      <div className="header-content">
        <a className="logo" href="#main" aria-label="SmartFlight home">
          <img src="/images/logo.svg" alt="" width="34" height="34" />
          SmartFlight
        </a>
        <nav className="site-nav" aria-label="Main navigation">
          <a className="active" href="#search">Explore flights</a>
          <a href="#popular">For you</a>
          {/* These pages will be added in the next stages. */}
          <button type="button" className="nav-button" disabled>My bookings</button>
          <button type="button" className="button" disabled>Sign in</button>
          <button type="button" className="button primary" disabled>Create account</button>
        </nav>
      </div>
    </header>
  );
}
