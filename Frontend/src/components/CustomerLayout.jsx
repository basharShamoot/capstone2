import React from 'react';

export function PageHeading({ title, description, children }) {
  return <header className="customer-page-heading">
    <div><h1>{title}</h1>{description && <p className="muted">{description}</p>}</div>
    {children}
  </header>;
}

export function AuthLayout({ title, description, children }) {
  return <section className="auth-layout">
    <div className="auth-scenery">
      <img src="/images/destinations/hero.jpg" alt="Istanbul waterfront at sunset" width="800" height="1000" />
      <div><p className="auth-scene-title">Keep your journeys together.</p>
        <p>Find flights, save your bookings and discover your next destination.</p></div>
    </div>
    <div className="auth-content">
      <PageHeading title={title} description={description} />
      {children}
    </div>
  </section>;
}

export function AccountLayout({ current, user, children }) {
  return <div className="account-layout">
    <aside className="panel account-sidebar">
      <div className="account-identity"><span className="profile-avatar" aria-hidden="true">{user.name.slice(0, 1).toUpperCase()}</span>
        <div><strong>{user.name}</strong><p className="small muted">{user.email}</p></div></div>
      <nav aria-label="Account navigation">
        {[['bookings', 'My bookings'], ['for-you', 'For you'], ['account', 'My account']].map(([route, label]) =>
          <a key={route} href={'#/' + route} aria-current={route === current ? 'page' : undefined}
            className={route === current ? 'active' : ''}>{label}</a>)}
      </nav>
      <p className="small muted account-demo">Demo workspace · Use sample details.</p>
    </aside>
    <div className="account-content">{children}</div>
  </div>;
}

export function EmptyState({ title, children, href = '#/home', action = 'Explore flights' }) {
  return <section className="panel customer-empty"><h2>{title}</h2>
    <p className="muted">{children}</p><a className="button primary" href={href}>{action}</a></section>;
}
