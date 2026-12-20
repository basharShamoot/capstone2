import React from 'react';
import { Steps, Fare, TripOverview } from '../components/Trip';
import { PageHeading } from '../components/CustomerLayout';

export default function PassengerDetails({ draft, flight, user, onDraftChange, onReview }) {
  const today = new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10);

  function readForm(form) {
    const fields = new FormData(form);
    return {
      ...draft,
      people: draft.people.map((_, index) => ({
        first: fields.get('first' + index), last: fields.get('last' + index),
        birth: fields.get('birth' + index), nationality: fields.get('nationality' + index),
      })),
      email: fields.get('email'), phone: fields.get('phone'), reviewed: false,
    };
  }

  function submit(event) {
    event.preventDefault();
    const details = readForm(event.currentTarget);
    onReview({
      ...details,
      people: details.people.map(person => ({
        first: person.first.trim(), last: person.last.trim(),
        birth: person.birth, nationality: person.nationality.trim(),
      })),
      email: details.email.trim(), phone: details.phone.trim(), reviewed: true,
    });
  }

  return <div className="customer-page">
    <Steps current={0} />
    <PageHeading title="Passenger details" description="Add each traveler’s details and a contact for this booking." />
    <div className="booking-layout">
      {/* Saving changes in App preserves the draft when the page is refreshed. */}
      <form className="stack" onSubmit={submit} onChange={event => onDraftChange(readForm(event.currentTarget))}>
        <TripOverview flight={flight} />
        {draft.people.map((person, index) => <fieldset className="panel passenger-card" key={index}>
          <legend>Passenger {index + 1}</legend>
          <p className="small muted">Enter a sample name as it would appear on a travel document.</p>
          <div className="fields">
            <label className="field">First name<input name={'first' + index} defaultValue={person.first} required pattern=".*\S.*" maxLength={64} /></label>
            <label className="field">Last name<input name={'last' + index} defaultValue={person.last} required pattern=".*\S.*" maxLength={64} /></label>
            <label className="field">Date of birth<input name={'birth' + index} type="date" defaultValue={person.birth} required max={today} /></label>
            <label className="field">Nationality<input name={'nationality' + index} defaultValue={person.nationality} required pattern=".*\S.*" maxLength={64} placeholder="e.g. Jordanian" /></label>
          </div>
        </fieldset>)}
        <fieldset className="panel passenger-card"><legend>Contact details</legend>
          <p className="small muted">Use sample contact information for this demo reservation.</p>
          <div className="fields">
            <label className="field">Email address<input name="email" type="email" required defaultValue={draft.email || user.email} /></label>
            <label className="field">Phone number<input name="phone" type="tel" maxLength={20} required
              pattern="\+?[0-9](?: *[0-9]){6,14}" title="Enter 7–15 digits, with optional spaces and a leading plus."
              defaultValue={draft.phone || user.phone} placeholder="+962 790000000" /></label>
          </div>
        </fieldset>
        <div className="booking-form-actions">
          <a className="button" href={'#/flight/' + flight.id + '?passengers=' + draft.people.length}>Back to flight</a>
          <button className="button primary">Review booking</button>
        </div>
      </form>
      <div className="booking-sidebar">
        <Fare flight={flight} count={draft.people.length} price={draft.price} heading="Fare summary">
          <p className="small muted">Your passenger count and selected fare are saved with this booking draft.</p>
        </Fare>
      </div>
    </div>
  </div>;
}
