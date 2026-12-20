import React, { useState } from 'react';
import Icon from './Icon';

import { dateLabel } from '../data/demo';

export default function SearchForm({ onSearch, airports, flights, initialValues }) {
  const [values, setValues] = useState(initialValues);
  const [error, setError] = useState('');
  const today = new Date();
  const minimumDate = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().slice(0, 10);

  const dates = [...new Set(flights.filter(f => f.fromCode === values.from && f.toCode === values.to &&
    f.seats >= Number(values.passengers)).map(f => f.date))].sort();

  // All four fields belong to one search. Update just the field that changed.
  function changeField(event) {
    const { name, value } = event.target;
    setValues(previous => ({ ...previous, [name]: value }));
    setError('');
  }

  function submitSearch(event) {
    event.preventDefault();
    if (!values.from || !values.to || values.from === values.to) {
      setError('Choose different departure and arrival airports.');
      return;
    }
    if (values.date < minimumDate) {
      setError('Choose today or a future departure date.');
      return;
    }
    onSearch({ ...values, passengers: Number(values.passengers) });
  }

  return (
    <form id="search" className="panel search-card" onSubmit={submitSearch}>
      <div className="search-heading">
        <h2>Find a flight</h2><span className="trip-type">One-way</span>
      </div>
      <div className="search-fields">
        <label className="field search-field">
          <Icon name="takeoff" /><span>From</span>
          <select name="from" value={values.from} onChange={changeField}>
            {airports.map(airport => <option key={airport.code} value={airport.code}>{airport.city} ({airport.code})</option>)}
          </select>
        </label>
        <label className="field search-field">
          <Icon name="landing" /><span>To</span>
          <select name="to" value={values.to} onChange={changeField}>
            {airports.map(airport => <option key={airport.code} value={airport.code}>{airport.city} ({airport.code})</option>)}
          </select>
        </label>
        <label className="field search-field">
          <Icon name="calendar" /><span>Departure</span>
          <input name="date" type="date" min={minimumDate} required value={values.date} onChange={changeField} />
        </label>
        <label className="field search-field">
          <Icon name="user" /><span>Passengers</span>
          <select name="passengers" value={values.passengers} onChange={changeField}>
            {[1, 2, 3, 4].map(count => <option key={count} value={count}>{count} passenger{count > 1 ? 's' : ''}</option>)}
          </select>
        </label>
        <button className="button primary search-submit" type="submit"><Icon name="search" />Search flights</button>
      </div>
      {error && <p className="form-error" role="alert">{error}</p>}
      <div className="date-options"><span className="small muted">Available dates</span>
        {dates.map(date => <button key={date} type="button" aria-pressed={values.date === date}
          onClick={() => { setValues({ ...values, date }); setError(''); }}>{dateLabel(date)}</button>)}
        {!dates.length && <span role="status">Try another route or group size.</span>}
      </div>
    </form>
  );
}
