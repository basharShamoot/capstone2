import React from 'react';
import { dateLabel } from '../data/demo';

export function Steps({ current }) {
  return <ol className="steps" aria-label="Booking progress">
    {['Passengers', 'Review', 'Confirmation'].map((name, i) =>
      <li key={name} aria-current={i === current ? 'step' : undefined}
        className={i === current ? 'current' : ''}><span>{i + 1}</span> {name}</li>
    )}
  </ol>;
}

export function Fare({ flight, count, price = flight.price, children }) {
  return <aside className="panel fare stack">
    <h2>Your trip</h2>
    <div><strong>{flight.fromCode} → {flight.toCode}</strong>
      <p className="small muted">{dateLabel(flight.date)} · {flight.id} · Economy</p></div>
    <div className="line-item"><span>{count} × JOD {price}</span><span>JOD {count * price}</span></div>
    <div className="line-item total"><strong>Total fare</strong><strong>JOD {count * price}</strong></div>
    {children}
  </aside>;
}

export function TravellerList({ trip }) {
  return <section className="panel stack">
    <h2>Passengers</h2>
    <ul className="travellers">{trip.people.map((p, index) => <li key={index}>
      <strong>{p.first} {p.last}</strong><span className="small muted">{dateLabel(p.birth)} · {p.nationality}</span>
    </li>)}</ul>
    <h3>Contact details</h3><p>{trip.email}<br />{trip.phone}</p>
  </section>;
}

export function Notice({ title, children, href = '#/home', action = 'Explore flights' }) {
  return <section className="panel empty-state"><h1>{title}</h1><p>{children}</p>
    <a className="button primary" href={href}>{action}</a>
  </section>;
}
