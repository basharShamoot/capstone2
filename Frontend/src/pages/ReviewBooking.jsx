import React from 'react';
import { Fare, Steps, TravellerList } from '../components/Trip';

export default function ReviewBooking({ draft, flight, onConfirm }) {
  return <div className="stack"><Steps current={1} /><h1>Review your booking</h1>
    <p className="muted">Check your passengers and total before confirming this demo reservation.</p>
    <div className="two-column"><div className="stack"><TravellerList trip={draft} />
      <a href="#/passengers">← Edit passenger details</a></div>
      <Fare flight={flight} count={draft.people.length} price={draft.price}>
        <button className="button primary" onClick={onConfirm}>Confirm booking</button>
        <p className="small muted">Demo reservation · No payment collected</p>
      </Fare></div>
  </div>;
}
