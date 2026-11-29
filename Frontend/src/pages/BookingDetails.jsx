import React, { useState } from 'react';
import { Fare, TravellerList } from '../components/Trip';
import { dateLabel } from '../data/demo';

export default function BookingDetails({ booking, flight, onCancel }) {
  const [asking, setAsking] = useState(false);
  return <div className="stack"><a href="#/bookings">← My bookings</a><h1>Booking details</h1>
    <div className="two-column"><div className="stack"><section className="panel stack">
      <p className="eyebrow">{booking.id}</p><h2>{flight.from} → {flight.to}</h2>
      <p>{flight.airline} · {flight.id} · {dateLabel(flight.date)}</p>
      <p>{flight.departure} – {flight.arrival} · {flight.duration} · Direct</p>
      <div>Status · <strong role="status">{booking.status}</strong></div></section>
      <TravellerList trip={booking} /></div>
      <Fare flight={flight} count={booking.people.length} price={booking.price}>
        {booking.status === 'Confirmed' && (asking ? <div className="stack">
          <p>Cancel this demo reservation for all passengers?</p>
          <button className="button danger" onClick={onCancel}>Yes, cancel booking</button>
          <button className="button" onClick={() => setAsking(false)}>Keep booking</button>
        </div> : <button className="button" onClick={() => setAsking(true)}>Cancel reservation</button>)}
      </Fare></div></div>;
}
