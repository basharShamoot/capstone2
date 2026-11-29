import React from 'react';
// Props are values received from the parent: flight and onView.
export default function FlightCard({ flight, passengers = 1 }) {
  const formattedDate = new Date(flight.date + 'T12:00:00').toLocaleDateString('en-GB', {
    day: 'numeric', month: 'short', year: 'numeric',
  });

  return (
    <article className="panel flight-card">
      <div className="flight-main">
        <div className="flight-heading">
          <h3>{flight.airline} <span className="muted small">· {flight.id}</span></h3>
          <span className={flight.seats > 0 ? 'badge available' : 'badge sold-out'}>
            {flight.seats > 0 ? 'Available' : 'Sold out'}
          </span>
        </div>
        <div className="flight-route">
          <div>
            <p className="flight-time">{flight.departure}</p>
            <p className="small muted">{flight.from} · {flight.fromCode}</p>
          </div>
          <div className="flight-line"><span>{flight.duration}</span><hr /><span>Direct</span></div>
          <div>
            <p className="flight-time">{flight.arrival}</p>
            <p className="small muted">{flight.to} · {flight.toCode}</p>
          </div>
        </div>
        <div className="flight-meta small muted">
          <span>{formattedDate}</span><span>{flight.seats} seats available</span><span>Economy</span>
        </div>
      </div>
      <div className="flight-price">
        <p><strong>{flight.price}</strong> <span className="small muted">JOD / person</span></p>
        {flight.seats > 0 ? (
          <a className="button primary" href={`#/flight/${flight.id}?passengers=${passengers}`}>View flight</a>
        ) : (
          <button className="button" type="button" disabled>Sold out</button>
        )}
      </div>
    </article>
  );
}
