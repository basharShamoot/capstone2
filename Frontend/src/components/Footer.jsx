import React from 'react';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-content">
        <div>
          <a className="logo" href="#/home"><img src="/images/logo.svg" alt="" width="36" height="36" />SmartFlight</a>
          <p className="small muted">Flights, thoughtfully connected.</p>
        </div>
        <nav aria-label="Footer navigation">
          <a href="#/home">Explore</a><a href="#/bookings">My bookings</a><a href="#/account">My account</a>
          <a href="#/admin">Admin</a>
        </nav>
      </div>
    </footer>
  );
}
