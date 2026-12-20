import React from 'react';
import { dateLabel, fareTotal } from '../data/demo';
import Icon from './Icon';

export default function FlightCard({ flight, passengers = 1, reason, showTotal = false }) {
  const enoughSeats = flight.seats >= passengers;

  return (
    <article className="panel flight-card">
      {reason && <p className="recommendation-reason"><Icon name="pin" />{reason}</p>}
      <div className="flight-heading">
        <h3 className="airline-name">
          <span className="airline-mark" aria-hidden="true">{flight.airlineInitials}</span>
          {flight.airline}
        </h3>
        <span className="small muted">{flight.id}</span>
      </div>
      <div className="flight-route">
        <div><p className="small muted">{flight.fromCode}</p><p className="flight-time">{flight.departure}</p></div>
        <div className="flight-line"><span>Direct · {flight.duration}</span><hr /></div>
        <div><p className="small muted">{flight.toCode}</p><p className="flight-time">{flight.arrival}{flight.arrivalDate && flight.arrivalDate !== flight.date && <small> · {dateLabel(flight.arrivalDate)}</small>}</p></div>
      </div>
      <div className="flight-meta small muted"><span>{dateLabel(flight.date)} · Economy</span>
        <span>{flight.seats > 0 ? flight.seats + ' seats available' : 'Sold out'}</span>
      </div>
      <div className="flight-price">
        <p><strong>JOD {flight.price}</strong><span className="small muted"> / person</span></p>
        {showTotal && <p className="flight-group-total">JOD {fareTotal(flight.price, passengers)} for {passengers} passenger{passengers > 1 ? 's' : ''}</p>}
        {enoughSeats ? (
          <a className="button primary" href={`#/flight/${flight.id}?passengers=${passengers}`}>View flight</a>
        ) : <button type="button" className="button" disabled>{flight.seats === 0 ? 'Sold out' : 'Too few seats'}</button>}
      </div>
    </article>
  );
}
