import React from 'react';

export default function DestinationCard({ destination, onExplore }) {
  return (
    <article className="destination-card">
      <img src={destination.image} alt={destination.imageAlt} width="600" height="390" loading="lazy" />
      <div className="destination-body">
        <div><h3>{destination.city}</h3><p className="small muted">{destination.country}</p></div>
        <div className="destination-fare">
          <span className="small muted">From</span>
          <strong>JOD {destination.price}</strong>
        </div>
      </div>
      <button className="destination-action" type="button" onClick={() => onExplore(destination)}>
        <span className="visually-hidden">Explore flights to </span>{destination.city}<span className="visually-hidden"> on {destination.date}</span>
      </button>
    </article>
  );
}
