import { upcoming } from '../data/schedule';
import React, { useState } from 'react';
import { Fare, TravellerList, TripOverview } from '../components/Trip';
import { PageHeading } from '../components/CustomerLayout';

export default function BookingDetails({ booking, flight, onCancel }) {
  const [asking, setAsking] = useState(false);
  return <div className="customer-page">
    <a className="text-link customer-back" href="#/bookings">My bookings</a>
    <PageHeading title="Booking details" description={'Reference ' + booking.id}>
      <span className={'badge ' + (booking.status === 'Confirmed' ? 'available' : booking.status === 'Pending' ? 'pending' : 'sold-out')} role="status">{booking.status}</span>
    </PageHeading>
    <div className="booking-layout">
      <div className="stack">
        <TripOverview flight={flight} />
        <TravellerList trip={booking} />
      </div>
      <div className="booking-sidebar">
        <Fare flight={flight} count={booking.people.length} price={booking.price} heading="Booking summary">
          <p className="small muted">Reference {booking.id}</p>
          {booking.status !== 'Cancelled' && upcoming(flight) ? (asking ? <div className="cancel-question stack">
            <h3>Cancel this reservation?</h3>
            <p className="small">All {booking.people.length} passenger{booking.people.length > 1 ? 's' : ''} will be cancelled and the seats returned to availability.</p>
            <button className="button danger" onClick={onCancel}>Yes, cancel booking</button>
            <button className="button" onClick={() => setAsking(false)}>Keep booking</button>
          </div> : <button className="button" onClick={() => setAsking(true)}>Cancel reservation</button>)
            : <p className="feedback" role="status">{booking.status === 'Cancelled' ? 'This reservation is cancelled.' : 'Departure has passed.'}</p>}
          <a className="button" href={'#/confirmation/' + booking.id}>View or print receipt</a>
          <a className="summary-back-link"  href="#/bookings">Back to my bookings</a>
        </Fare>
      </div>
    </div>
  </div>;
}
