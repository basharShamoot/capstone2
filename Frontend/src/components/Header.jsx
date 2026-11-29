import React from 'react';

export default function Header({ page, user, onSignOut }) {
  const links = [['home', 'Explore flights'], ['for-you', 'For you'], ['bookings', 'My bookings']];
  return (
    <header className="site-header">
      <div className="header-content">
        <a className="logo" href="#/home"><img src="/images/logo.svg" alt="" width="34" height="34" />SmartFlight</a>
        <nav className="site-nav" aria-label="Main navigation">
          {links.map(([route, label]) => (
            <a key={route} href={'#/' + route} aria-current={page === route ? 'page' : undefined}
              className={page === route ? 'active' : ''}>{label}</a>
          ))}
          {user ? <>
            <a className="button" href="#/account">My account</a>
            <button className="nav-button" onClick={onSignOut}>Sign out</button>
          </> : <>
            <a className="button" href="#/login">Sign in</a>
            <a className="button primary" href="#/register">Create account</a>
          </>}
        </nav>
      </div>
    </header>
  );
}
