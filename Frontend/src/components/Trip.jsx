import React from 'react';
import { dateLabel, fareTotal } from '../data/demo';

export function Steps({ current }) {
  return <ol className="steps" aria-label="Booking progress">
    {['Passengers', 'Review', 'Confirmation'].map((name, index) =>
      <li key={name} aria-current={index === current ? 'step' : undefined}
        className={index === current ? 'current' : index < current ? 'completed' : ''}>
        <span aria-hidden="true">{index < current ? '✓' : index + 1}</span>
        {current === 1 && index === 0 ? <a href="#/passengers">{name}</a> : name}
      </li>
    )}
  </ol>;
}

export function Fare({ flight, count, price = flight.price, children, heading = 'Your trip' }) {
  return <aside className="panel fare stack">
    <h2>{heading}</h2>
    <div><strong>{flight.fromCode} → {flight.toCode}</strong>
      <p className="small muted">{dateLabel(flight.date)} · {flight.id} · Economy</p></div>
    <div className="line-item"><span>{count} × JOD {price}</span><span>JOD {fareTotal(price, count)}</span></div>
    <div className="line-item total" role="status" aria-live="polite" aria-atomic="true">
      <strong>Total fare</strong><strong>JOD {fareTotal(price, count)}</strong>
    </div>
    {children}
  </aside>;
}

export function TripOverview({ flight }) {
  return <section className="panel trip-overview" aria-label="Flight summary">
    <div className="trip-overview-heading">
      <span className="airline-mark" aria-hidden="true">{flight.airlineInitials}</span>
      <div><strong>{flight.airline}</strong><p className="small muted">{flight.id} · {dateLabel(flight.date)} · Economy</p></div>
    </div>
    <div className="overview-route">
      <div><span className="small muted">{flight.from} · {flight.fromCode}</span><strong>{flight.departure}</strong></div>
      <div className="overview-duration"><span>{flight.duration}</span><hr /><span>Direct</span></div>
      <div><span className="small muted">{flight.to} · {flight.toCode}</span><strong>{flight.arrival}{flight.arrivalDate && flight.arrivalDate !== flight.date && <small> · {dateLabel(flight.arrivalDate)}</small>}</strong></div>
    </div>
    <p className="small muted">Demo times use your device time zone.</p>
  </section>;
}

export function TravellerList({ trip }) {
  return <section className="panel traveller-panel">
    <div className="section-heading"><h2>Passengers</h2><span className="small muted">{trip.people.length} passenger{trip.people.length > 1 ? 's' : ''}</span></div>
    <ul className="travellers">{trip.people.map((person, index) => <li key={index}>
      <strong>{person.first} {person.last}</strong>
      <span className="small muted">{dateLabel(person.birth)} · {person.nationality}</span>
    </li>)}</ul>
    <div className="traveller-contact"><h3>Contact details</h3><p>{trip.email}</p><p className="muted">{trip.phone}</p></div>
  </section>;
}

export function Notice({ title, children, href = '#/home', action = 'Explore flights' }) {
  return <section className="panel empty-state route-notice"><h1>{title}</h1>
    <p className="muted">{children}</p><a className="button primary" href={href}>{action}</a>
  </section>;
}
