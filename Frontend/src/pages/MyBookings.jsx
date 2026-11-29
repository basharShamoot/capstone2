import React, { useState } from 'react';
import { dateLabel } from '../data/demo';
import { Notice } from '../components/Trip';

export default function MyBookings({ bookings, flights }) {
  const [filter, setFilter] = useState('All');
  const shown = bookings.filter(b => filter === 'All' || b.status === filter);
  return <div className="stack"><h1>My bookings</h1>
    <div className="actions" aria-label="Filter bookings">{['All', 'Confirmed', 'Cancelled'].map(status =>
      <button key={status} className={'button ' + (filter === status ? 'primary' : '')}
        aria-pressed={filter === status} onClick={() => setFilter(status)}>{status}</button>)}</div>
    {shown.length === 0 && <Notice title="No bookings here yet">Reservations matching this filter will appear here.</Notice>}
    {shown.map(b => {
      const flight = flights.find(f => f.id === b.flightId);
      return <article key={b.id} className="panel booking-row"><div className="stack tight">
        <p className="small muted">{b.id}</p><h2>{flight.from} → {flight.to}</h2>
        <p>{dateLabel(flight.date)} · {flight.departure} · {b.people.length} passenger(s)</p>
      </div><div className="stack tight"><span className={'badge ' + (b.status === 'Confirmed' ? 'available' : 'sold-out')}>{b.status}</span>
        <strong>JOD {b.price * b.people.length}</strong><a href={'#/booking/' + b.id}>View booking details →</a></div></article>;
    })}
  </div>;
}
