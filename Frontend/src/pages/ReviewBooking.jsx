import React from 'react';
import { Fare, Steps, TravellerList, TripOverview } from '../components/Trip';
import { PageHeading } from '../components/CustomerLayout';

export default function ReviewBooking({ draft, flight, onConfirm }) {
  return <div className="customer-page">
    <Steps current={1} />
    <PageHeading title="Review your booking" description="Check your flight, passenger details and total fare before submitting." />
    <div className="booking-layout">
      <div className="stack">
        <TripOverview flight={flight} />
        <TravellerList trip={draft} />
        <a className="button edit-passengers" href="#/passengers">Edit passenger details</a>
      </div>
      <div className="booking-sidebar">
        <Fare flight={flight} count={draft.people.length} price={draft.price} heading="Fare summary">
          <div className="demo-reservation"><strong>Demo reservation</strong>
            <p className="small muted">Submitting holds your seats pending admin approval. Use sample details only.</p></div>
          <button className="button primary" onClick={onConfirm}>Submit booking request</button>
          <a href="#/passengers" className="summary-back-link">Back to passengers</a>
        </Fare>
      </div>
    </div>
  </div>;
}
