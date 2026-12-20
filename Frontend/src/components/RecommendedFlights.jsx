import React from 'react';
import FlightCard from './FlightCard';

export default function RecommendedFlights({ suggestions, personalized }) {
  return (
    <section className="recommendations-section" aria-labelledby="recommendations-title">
      <div className="section-heading">
        <div>
          <h2 id="recommendations-title">{personalized ? 'A little more you.' : 'A good place to start.'}</h2>
          <p className="muted">{personalized
            ? 'Suggestions shaped by your searches, flight views and bookings.'
            : 'Explore available fares. Your suggestions will grow with your interests.'}</p>
        </div>
        <a className="text-link" href="#/for-you">View recommendations</a>
      </div>
      <div className="recommendation-grid">
        {suggestions.map(({ flight, reason }) => <FlightCard key={flight.id} flight={flight} reason={reason} />)}
      </div>
      {suggestions.length === 0 && <p className="panel">No available flights to suggest right now.</p>}
    </section>
  );
}
