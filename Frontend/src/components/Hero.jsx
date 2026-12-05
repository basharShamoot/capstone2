import React from 'react';

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <img className="hero-image" src="/images/destinations/hero.jpg"
        alt="Boats on the Bosphorus beside Ortakoy Mosque and the bridge in Istanbul"
        width="1536" height="864" fetchPriority="high" />
      <div className="hero-shade" />
      <div className="hero-copy">
        <h1 id="hero-title">Your next journey,<br />beautifully chosen.</h1>
        <p>Explore flights. Discover places that feel like you.</p>
      </div>
    </section>
  );
}
