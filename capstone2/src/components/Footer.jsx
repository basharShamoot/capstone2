import React from 'react';
export default function Footer() {
  return (
    <footer className="site-footer">
      <div>
        <a className="logo" href="#main">
          <img src="/images/logo.svg" alt="" width="34" height="34" />
          SmartFlight
        </a>
        <p className="small muted">A smarter way to find your next flight.</p>
      </div>
      <div className="footer-note">
        <p>SmartFlight · Capstone project</p>
        <p className="small">Account and booking pages are coming next.</p>
      </div>
    </footer>
  );
}
