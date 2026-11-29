import React from 'react';
export default function DestinationCard({ destination, onExplore }) {
  return (
    <article className="panel destination-card">
      <img src={destination.image} alt={`Illustrated ${destination.city} skyline`} />
      <div className="destination-body">
        <div className="destination-heading">
          <h3>{destination.city}</h3>
          <span className="small muted">From JOD {destination.price}</span>
        </div>
        <p className="small muted">{destination.description}</p>
        <button type="button" className="button" onClick={() => onExplore(destination)}>
          Explore flights
        </button>
      </div>
    </article>
  );
}
