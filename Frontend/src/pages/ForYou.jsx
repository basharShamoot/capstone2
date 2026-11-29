import React from 'react';
import FlightCard from '../components/FlightCard';

export default function ForYou({ flights, interests, bookings }) {
  const scores = { ...interests };
  for (const b of bookings.filter(b => b.status === 'Confirmed')) {
    const destination = flights.find(f => f.id === b.flightId).toCode;
    scores[destination] = (scores[destination] || 0) + 3;
  }
  const suggestions = flights.filter(f => f.seats > 0).sort((a, b) =>
    (scores[b.toCode] || 0) - (scores[a.toCode] || 0) || a.price - b.price);
  return <div className="stack"><h1>For you</h1>
    <p className="muted">{Object.keys(scores).length
      ? 'Available flights ranked using destinations you searched for or booked in this demo.'
      : 'Start with our lowest available fares. Search a destination to personalize this list.'}</p>
    {suggestions.slice(0, 3).map(f => <div className="suggestion" key={f.id}>
      <p className="small">{scores[f.toCode] ? 'Based on your interest in ' + f.to : 'Available fare to ' + f.to}</p>
      <FlightCard flight={f} />
    </div>)}
    {!suggestions.length && <p className="panel">All sample flights are sold out.</p>}
  </div>;
}
