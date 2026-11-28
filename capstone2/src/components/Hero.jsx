import React from 'react';
export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="eyebrow">Your next journey starts here</p>
        <h1 id="hero-title">Good flights.<br />Better possibilities.</h1>
        <p className="muted">
          Explore available flights, discover destinations you love,
          and keep every booking in one place.
        </p>
        <div className="hero-benefits small">
          <span><span aria-hidden="true">✓</span> Clear flight details</span>
          <span><span aria-hidden="true">✧</span> Personal suggestions</span>
        </div>
      </div>
      <div className="hero-art">
        <img src="/images/hero.svg" alt="Illustrated plane flying above a destination skyline" />
        <div className="art-label">
          Amman to everywhere<br />
          <strong>Find your next destination</strong>
        </div>
      </div>
    </section>
  );
}
