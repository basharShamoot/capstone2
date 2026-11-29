import React from 'react';
import { Steps, Fare } from '../components/Trip';

export default function PassengerDetails({ draft, flight, user, onReview }) {
  function submit(event) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const people = draft.people.map((_, i) => ({
      first: fields.get('first' + i).trim(), last: fields.get('last' + i).trim(),
      birth: fields.get('birth' + i), nationality: fields.get('nationality' + i).trim(),
    }));
    onReview({ ...draft, people, email: fields.get('email').trim(), phone: fields.get('phone').trim(), reviewed: true });
  }
  return <div className="stack"><Steps current={0} /><h1>Passenger details</h1>
    <p className="muted">Use fictional passenger and contact details for this demo.</p>
    <div className="two-column"><form className="stack" onSubmit={submit}>
      {draft.people.map((p, i) => <fieldset className="panel fields" key={i}>
        <legend>Passenger {i + 1}</legend>
        <label className="field">First name<input name={'first' + i} defaultValue={p.first} required pattern=".*\S.*" maxLength={64} /></label>
        <label className="field">Last name<input name={'last' + i} defaultValue={p.last} required pattern=".*\S.*" maxLength={64} /></label>
        <label className="field">Date of birth<input name={'birth' + i} type="date" defaultValue={p.birth} required max={new Date().toISOString().slice(0, 10)} /></label>
        <label className="field">Nationality<input name={'nationality' + i} defaultValue={p.nationality} required pattern=".*\S.*" maxLength={64} /></label>
      </fieldset>)}
      <fieldset className="panel fields"><legend>Contact details</legend>
        <label className="field">Email<input name="email" type="email" required defaultValue={draft.email || user.email} /></label>
        <label className="field">Phone<input name="phone" type="tel" required pattern="\+?[0-9](?: *[0-9]){6,14}" title="Enter 7–15 digits, optionally separated by spaces, with an optional leading plus." defaultValue={draft.phone || user.phone} /></label>
      </fieldset>
      <div className="actions"><a className="button" href={'#/flight/' + flight.id + '?passengers=' + draft.people.length}>Back to flight</a>
        <button className="button primary">Review booking</button></div>
    </form><Fare flight={flight} count={draft.people.length} /></div>
  </div>;
}
