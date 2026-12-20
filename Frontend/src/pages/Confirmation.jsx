import { fareTotal } from '../data/demo';
import React from 'react';
import { Steps, TripOverview } from '../components/Trip';

export default function Confirmation({ booking, flight }) {
  const info = {
    Pending: ['Awaiting approval', 'Your seats are held. Check My bookings for the admin decision.'],
    Confirmed: ['Booking confirmed', 'Your reservation has been approved. Keep the reference below.'],
    Cancelled: ['Booking cancelled', 'Your seats have been released.']
  }[booking.status];
  return <div className="customer-page receipt">
    <Steps current={2} />
    <section className={'ticket ' + booking.status.toLowerCase()}>
      <div><p className="ticket-label">SMARTFLIGHT &nbsp; / &nbsp; {booking.status.toUpperCase()}</p>
        <h1>{info[0]}</h1><p>{info[1]}</p></div>
      <div className="stub"><span>Booking reference</span><strong>{booking.id}</strong>
        <span>Demo receipt · Not valid for travel</span></div>
    </section>
    <TripOverview flight={flight} />
    <dl className="confirmation-facts panel">
      <div><dt>Passengers</dt><dd>{booking.people.length}</dd></div>
      <div><dt>Total fare</dt><dd>JOD {fareTotal(booking.price, booking.people.length)}</dd></div>
      <div><dt>Booking contact</dt><dd>{booking.email}</dd></div>
    </dl>
    <p className="receipt-names">{booking.people.map(p => p.first + ' ' + p.last).join(' · ')}</p>
    <div className="actions confirmation-actions">
      <button className="button" onClick={() => window.print()}>Print / Save as PDF</button>
      <a className="button primary" href={'#/booking/' + booking.id}>View booking details</a>
      <a className="button" href="#/bookings">My bookings</a>
      <a className="text-link" href="#/home">Explore more flights</a>
    </div>
  </div>;
}
