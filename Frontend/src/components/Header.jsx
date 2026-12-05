import React, { useState } from 'react';
import Icon from './Icon';

const navigation = [
  { page: 'home', label: 'Explore' },
  { page: 'for-you', label: 'For you' },
  { page: 'bookings', label: 'My bookings' },
];

export default function Header({ page, user, onSignOut }) {
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="site-header">
      <div className="header-content">
        <a className="logo" href="#/home" onClick={closeMenu}>
          <img src="/images/logo.svg" alt="" width="36" height="36" />
          SmartFlight
        </a>
        <button type="button" className="menu-toggle" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
          aria-expanded={menuOpen} aria-controls="main-navigation" onClick={() => setMenuOpen(!menuOpen)}>
          <Icon name={menuOpen ? 'close' : 'menu'} />
        </button>
        <nav id="main-navigation" className={'site-nav' + (menuOpen ? ' is-open' : '')} aria-label="Main navigation"
          onKeyDown={event => { if (event.key === 'Escape') closeMenu(); }}>
          <div className="nav-links">
            {navigation.map(link => (
              <a key={link.page} href={'#/' + link.page} onClick={closeMenu}
                className={page === link.page ? 'active' : ''}
                aria-current={page === link.page ? 'page' : undefined}>{link.label}</a>
            ))}
          </div>
          <div className="nav-account">
            {user ? <>
              <a className="button" href="#/account" onClick={closeMenu}>My account</a>
              <button className="nav-button" onClick={() => { closeMenu(); onSignOut(); }}>Sign out</button>
            </> : <>
              <a className="button" href="#/login" onClick={closeMenu}>Sign in</a>
              <a className="button primary" href="#/register" onClick={closeMenu}>Create account</a>
            </>}
          </div>
        </nav>
      </div>
    </header>
  );
}
