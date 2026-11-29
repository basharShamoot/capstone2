import React, { useState } from 'react';

// onSearch is a function passed to this component by Home.jsx.
export default function SearchForm({ onSearch, initialValues }) {
  // useState remembers a value. Calling its setter updates the page.
  const [from, setFrom] = useState(initialValues ? initialValues.from : 'AMM');
  const [to, setTo] = useState(initialValues ? initialValues.to : 'IST');
  const [date, setDate] = useState(initialValues ? initialValues.date : '2027-01-15');
  const [passengers, setPassengers] = useState(initialValues ? String(initialValues.passengers) : '1');
  const [error, setError] = useState('');

  function handleSubmit(event) {
    event.preventDefault(); // Stop the browser from reloading the page.

    if (from === to) {
      setError('Departure and arrival airports must be different.');
      return;
    }

    setError('');
    onSearch({ from, to, date, passengers: Number(passengers) });
  }

  return (
    <form id="search" className="panel search-card" onSubmit={handleSubmit}>
      <div className="search-heading">
        <h2>Find a flight</h2>
        <span className="small muted">One-way flights</span>
      </div>
      <div className="search-fields">
        <label className="field">
          From
          <select value={from} onChange={(event) => setFrom(event.target.value)}>
            <option value="AMM">Amman (AMM)</option>
            <option value="CAI">Cairo (CAI)</option>
            <option value="IST">Istanbul (IST)</option>
            <option value="DXB">Dubai (DXB)</option>
          </select>
        </label>
        <label className="field">
          To
          <select value={to} onChange={(event) => setTo(event.target.value)}>
            <option value="IST">Istanbul (IST)</option>
            <option value="CAI">Cairo (CAI)</option>
            <option value="DXB">Dubai (DXB)</option>
            <option value="AMM">Amman (AMM)</option>
          </select>
        </label>
        <label className="field">
          Departure
          <input type="date" required value={date} onChange={(event) => setDate(event.target.value)} />
        </label>
        <label className="field">
          Passengers
          <select value={passengers} onChange={(event) => setPassengers(event.target.value)}>
            <option value="1">1</option>
            <option value="2">2</option>
            <option value="3">3</option>
            <option value="4">4</option>
          </select>
        </label>
        <button className="button primary" type="submit">Search flights</button>
      </div>
      {error && <p className="form-error" role="alert">{error}</p>}
      <p className="search-hint small muted">
        Try Amman to Istanbul on 15 Jan, Cairo on 18 Jan, or Dubai on 22 Jan 2027.
      </p>
    </form>
  );
}
