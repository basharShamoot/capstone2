import React, { useState } from 'react';
import { destinations } from '../data/flights';
import { dateLabel } from '../data/demo';
import { Fare } from '../components/Trip';

export default function FlightDetails({ flight, passengers, onBook }) {
  const [count, setCount] = useState(passengers);
  const destination = destinations.find(d => d.code === flight.toCode);
  const enough = count <= flight.seats;
  return <div className="stack">
    <a href="#/results">← Search results</a>
    <div className="trip-cover">
      <div><p className="eyebrow">Flight details</p><h1>{flight.from} to {flight.to}</h1>
        <p>{dateLabel(flight.date)} · {flight.airline} · {flight.id}</p></div>
      <img src={destination.image} alt="" />
    </div>
    <div className="two-column">
      <section className="panel stack"><h2>Flight itinerary</h2>
        <div className="itinerary"><div><strong>{flight.departure}</strong><p>{flight.from} ({flight.fromCode})</p></div>
          <span>{flight.duration} · Direct</span><div><strong>{flight.arrival}</strong><p>{flight.to} ({flight.toCode})</p></div></div>
        <p className="small muted">All times are local to each airport.</p>
        <div className="line-item"><span>Cabin</span><strong>Economy</strong></div>
        <div className="line-item"><span>Available seats</span><strong>{flight.seats}</strong></div>
      </section>
      <Fare flight={flight} count={count}>
        <label className="field">Passengers<select value={count} onChange={e => setCount(Number(e.target.value))}>
          {[1, 2, 3, 4].map(n => <option key={n}>{n}</option>)}
        </select></label>
        <button className="button primary" disabled={!enough} onClick={() => onBook(flight, count)}>Continue to passengers</button>
        {!enough && <p role="status">This flight has too few seats for your group.</p>}
      </Fare>
    </div>
  </div>;
}
