import React from 'react';
import { Steps } from '../components/Trip';
import { dateLabel } from '../data/demo';

export default function Confirmation({ booking, flight }) {
  return <div className="stack"><Steps current={2} /><section className="panel receipt stack">
    <span className="checkmark" aria-hidden="true">{booking.status === 'Confirmed' ? '✓' : '–'}</span>
    <h1>Booking {booking.status.toLowerCase()}</h1><p>{flight.from} → {flight.to} · {dateLabel(flight.date)}</p>
    <div className="reference"><span>Booking reference</span><strong>{booking.id}</strong></div>
    <p>{booking.people.length} passenger(s) · JOD {booking.price * booking.people.length}</p>
    <div className="actions"><a className="button primary" href={'#/booking/' + booking.id}>View booking details</a>
    <a className="button" href="#/bookings">My bookings</a></div></section></div>;
}
