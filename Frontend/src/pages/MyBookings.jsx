import React, { useState } from 'react';
import { dateLabel, fareTotal } from '../data/demo';
import { destinations } from '../data/flights';
import { AccountLayout, EmptyState, PageHeading } from '../components/CustomerLayout';

export default function MyBookings({ bookings, flights, user }) {
  const [filter, setFilter] = useState('All');
  const shown = bookings.filter(booking => filter === 'All' || booking.status === filter);

  return <AccountLayout current="bookings" user={user}>
    <PageHeading title="My bookings" description="Your journeys and reservation details, together in one place.">
      <a className="button primary" href="#/home">Find a flight</a>
    </PageHeading>
    <div className="booking-tabs" aria-label="Filter bookings">
      {['All', 'Pending', 'Confirmed', 'Cancelled'].map(status => {
        const count = bookings.filter(booking => status === 'All' || booking.status === status).length;
        return <button type="button" key={status} className={filter === status ? 'active' : ''}
          aria-pressed={filter === status} onClick={() => setFilter(status)}>{status}<span>{count}</span></button>;
      })}
    </div>
    <p className="visually-hidden" role="status">{shown.length} bookings shown</p>
    <div className="booking-list">
      {shown.length === 0 && <EmptyState title={bookings.length ? 'No bookings match this filter' : 'Your next journey starts here'}>
        {bookings.length ? 'Choose another status to view your reservations.' : 'Find a flight and your first booking will appear here.'}
      </EmptyState>}
      {shown.map(booking => {
        const flight = flights.find(item => item.id === booking.flightId);
        const destination = destinations.find(item => item.code === flight.toCode);
        return <article key={booking.id} className="panel booking-card">
          {destination && <img className="booking-photo" src={destination.image} alt="" loading="lazy" width="200" height="200" />}
          <div className="booking-card-main">
            <div className="booking-card-top"><span className="small muted">{booking.id}</span>
              <span className={'badge ' + (booking.status === 'Confirmed' ? 'available' : booking.status === 'Pending' ? 'pending' : 'sold-out')}>{booking.status}</span></div>
            <h2>{flight.from} to {flight.to}</h2>
            <p className="small muted">{dateLabel(flight.date)} · {flight.airline} · {flight.id}</p>
            <p>{flight.departure} – {flight.arrival} · {booking.people.length} passenger{booking.people.length > 1 ? 's' : ''}</p>
            <div className="booking-card-bottom"><strong>JOD {fareTotal(booking.price, booking.people.length)}</strong>
              <a className="button" href={'#/booking/' + booking.id}>View booking details</a></div>
          </div>
        </article>;
      })}
    </div>
  </AccountLayout>;
}
