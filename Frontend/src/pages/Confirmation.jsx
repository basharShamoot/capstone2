import React from 'react';
import { Steps, TripOverview } from '../components/Trip';

export default function Confirmation({ booking, flight }) {
  const confirmed = booking.status === 'Confirmed';
  return <div className="customer-page confirmation-page">
    <Steps current={2} />
    <section className={'panel confirmation-banner' + (!confirmed ? ' is-cancelled' : '')}>
      <span className="confirmation-icon" aria-hidden="true">{confirmed ? '✓' : '−'}</span>
      <h1>Booking {booking.status.toLowerCase()}</h1>
      <p className="muted">{confirmed ? 'Your demo reservation is saved. Keep the reference below to find it in My bookings.' : 'This reservation has been cancelled. You can view its details in My bookings.'}</p>
      <div className="confirmation-reference"><span className="small muted">Booking reference</span><strong>{booking.id}</strong></div>
    </section>
    <TripOverview flight={flight} />
    <dl className="confirmation-facts panel">
      <div><dt>Passengers</dt><dd>{booking.people.length}</dd></div>
      <div><dt>Total fare</dt><dd>JOD {booking.price * booking.people.length}</dd></div>
      <div><dt>Booking contact</dt><dd>{booking.email}</dd></div>
    </dl>
    <div className="actions confirmation-actions">
      <a className="button primary" href={'#/booking/' + booking.id}>View booking details</a>
      <a className="button" href="#/bookings">My bookings</a>
      <a className="text-link" href="#/home">Explore more flights</a>
    </div>
  </div>;
}
