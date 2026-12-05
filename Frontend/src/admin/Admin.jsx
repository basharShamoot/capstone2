import React, { useState } from 'react';
import { flights as sampleFlights } from '../data/flights';
import { dateLabel } from '../data/demo';
import './admin.css';
import { BookingsPage, SeatsPage, AnalyticsPage, ForecastPage } from './AdminPages';

const storageKey = 'smartflight.admin.demo.v1';
const menu = [
  ['dashboard', 'Overview'], ['flights', 'Flights'], ['bookings', 'Bookings'],
  ['seats', 'Seats'], ['analytics', 'Analytics'], ['forecast', 'Demand forecast'],
];

// Keep this prototype's management data together for a later API integration.
function loadData() {
  try {
    const saved = JSON.parse(sessionStorage.getItem(storageKey));
    if (saved && Array.isArray(saved.flights) && Array.isArray(saved.bookings)) return saved;
  } catch {
    // A new tab starts with sample flights.
  }
  return { flights: sampleFlights.map(f => ({ ...f, capacity: f.seats, active: true })), bookings: [] };
}

const emptyFlight = {
  id: '', airline: '', from: 'Amman', fromCode: 'AMM', to: '', toCode: '',
  date: '', departure: '', arrival: '', duration: '', price: '', capacity: '', active: true,
};

function FlightForm({ flight, onSave, onCancel }) {
  const [values, setValues] = useState(flight || emptyFlight);
  const [error, setError] = useState('');
  function change(event) {
    const { name, value } = event.target;
    setValues(previous => ({ ...previous, [name]: value }));
  }
  function submit(event) {
    event.preventDefault();
    const result = onSave({ ...values, id: values.id.trim().toUpperCase(), airline: values.airline.trim(),
      from: values.from.trim(), to: values.to.trim(), fromCode: values.fromCode.trim().toUpperCase(),
      toCode: values.toCode.trim().toUpperCase(), duration: values.duration.trim(),
      price: Number(values.price), capacity: Number(values.capacity) }, Boolean(flight));
    if (result) setError(result);
  }
  return <form className="panel admin-form" onSubmit={submit}>
    <h2>{flight ? 'Edit flight' : 'Add a flight'}</h2>
    <div className="admin-form-grid">
      <label className="field">Flight number<input name="id" required value={values.id} onChange={change} disabled={Boolean(flight)} maxLength={12} /></label>
      <label className="field">Airline<input name="airline" required value={values.airline} onChange={change} maxLength={60} /></label>
      <label className="field">From city<input name="from" required value={values.from} onChange={change} /></label>
      <label className="field">From code<input name="fromCode" required pattern="[A-Za-z]{3}" value={values.fromCode} onChange={change} /></label>
      <label className="field">To city<input name="to" required value={values.to} onChange={change} /></label>
      <label className="field">To code<input name="toCode" required pattern="[A-Za-z]{3}" value={values.toCode} onChange={change} /></label>
      <label className="field">Departure date<input type="date" name="date" required value={values.date} onChange={change} /></label>
      <label className="field">Departure time<input type="time" name="departure" required value={values.departure} onChange={change} /></label>
      <label className="field">Arrival time<input type="time" name="arrival" required value={values.arrival} onChange={change} /></label>
      <label className="field">Duration<input name="duration" required placeholder="e.g. 2h 30m" value={values.duration} onChange={change} /></label>
      <label className="field">Fare per passenger (JOD)<input type="number" min="0" step="0.01" name="price" required value={values.price} onChange={change} /></label>
      <label className="field">Seat capacity<input type="number" min="0" step="1" name="capacity" required value={values.capacity} onChange={change} /></label>
    </div>
    {error && <p className="form-error" role="alert">{error}</p>}
    <div className="admin-actions"><button className="button primary">Save flight</button><button type="button" className="button" onClick={onCancel}>Cancel</button></div>
  </form>;
}

function FlightTable({ flights, bookings, onEdit, onToggle, seating = false }) {
  return <div className="panel admin-table-wrap"><table className="admin-table">
    <thead><tr><th>Flight</th><th>Route</th><th>Date</th>{seating ? <><th>Capacity</th><th>Reserved</th><th>Available</th></> : <><th>Fare</th><th>Status</th><th>Actions</th></>}</tr></thead>
    <tbody>{flights.map(flight => {
      const reserved = bookings.filter(b => b.flightId === flight.id && b.status === 'Confirmed').reduce((n, b) => n + b.passengers, 0);
      return <tr key={flight.id}><td><strong>{flight.id}</strong><small>{flight.airline}</small></td><td>{flight.fromCode} → {flight.toCode}</td><td>{dateLabel(flight.date)}</td>
        {seating ? <><td>{flight.capacity}</td><td>{reserved}</td><td>{Math.max(0, flight.capacity - reserved)}</td></> : <><td>JOD {flight.price}</td><td><span className={'admin-status ' + (flight.active ? 'on' : 'off')}>{flight.active ? 'Enabled' : 'Hidden'}</span></td><td><div className="admin-actions"><button className="admin-link" onClick={() => onEdit(flight)}>Edit</button><button className="admin-link" onClick={() => onToggle(flight)}>{flight.active ? 'Hide' : 'Show'}</button></div></td></>}
      </tr>;
    })}</tbody>
  </table>{flights.length === 0 && <p className="admin-empty">No flights match your search.</p>}</div>;
}

export default function Admin({ customerData, onCancelBooking, onSignOut }) {
  const [data, setData] = useState(loadData);
  const [section, setSection] = useState('dashboard');
  const [editing, setEditing] = useState(null);
  const [adding, setAdding] = useState(false);
  const [query, setQuery] = useState('');
  const [notice, setNotice] = useState('');
  const [storageError, setStorageError] = useState(false);
  const bookings = customerData.bookings;
  function save(next) {
    setData(next);
    try { sessionStorage.setItem(storageKey, JSON.stringify(next)); } catch { setStorageError(true); }
  }
  function saveFlight(flight, isEdit) {
    if (!flight.id || !flight.airline || !flight.from || !flight.to || !flight.duration) return 'Complete all fields.';
    if (flight.fromCode === flight.toCode) return 'Departure and arrival airports must be different.';
    if (!isEdit && data.flights.some(item => item.id === flight.id)) return 'This flight number already exists.';
    const reserved = bookings.filter(b => b.flightId === flight.id && b.status === 'Confirmed').reduce((n, b) => n + b.people.length, 0);
    if (flight.capacity < reserved) return 'Capacity cannot be lower than the number of reserved seats.';
    const next = isEdit ? data.flights.map(item => item.id === flight.id ? flight : item) : [...data.flights, flight];
    save({ ...data, flights: next });
    setAdding(false); setEditing(null); setNotice(isEdit ? 'Flight updated.' : 'Flight added.');
    return '';
  }
  function toggle(flight) {
    save({ ...data, flights: data.flights.map(item => item.id === flight.id ? { ...item, active: !item.active } : item) });
    setNotice(flight.active ? 'Flight hidden in this demo.' : 'Flight enabled in this demo.');
  }
  function navigate(page) { setSection(page); setQuery(''); setEditing(null); setAdding(false); setNotice(''); }
  const shownFlights = data.flights.filter(f => (f.id + ' ' + f.airline + ' ' + f.from + ' ' + f.to).toLowerCase().includes(query.toLowerCase()));
  const confirmed = bookings.filter(b => b.status === 'Confirmed');
  const reserved = confirmed.reduce((n, b) => n + b.people.length, 0);
  const capacity = data.flights.reduce((n, flight) => n + flight.capacity, 0);
  return <div className="admin-shell">
    <header className="admin-site-header">
      <div className="admin-header-content">
        <a className="logo" href="#/home"><img src="/images/logo.svg" alt="" width="36" height="36" />SmartFlight</a>
        <div className="admin-header-actions"><a href="#/home">Customer website</a><button className="button" onClick={onSignOut}>Sign out</button></div>
      </div>
    </header>
    <aside className="admin-sidebar">
      <p className="admin-sidebar-label">MANAGEMENT</p>
      <nav aria-label="Management navigation">{menu.map(([key, label]) =>
        <button key={key} className={section === key ? 'active' : ''} aria-current={section === key ? 'page' : undefined} onClick={() => navigate(key)}>{label}</button>)}</nav>
      
    </aside>
    <main className="admin-main">
      <header className="admin-top"><div><p className="admin-kicker">SMARTFLIGHT MANAGEMENT</p><h1>{menu.find(item => item[0] === section)[1]}</h1></div><span className="admin-demo-label">Demo workspace</span></header>
      <p className="admin-demo-note">Management preview · Data is saved in this browser tab. Customer bookings are shared within this tab. Flight edits remain in the management demo.</p>
      {storageError && <p className="admin-alert" role="alert">Browser storage is unavailable. Changes will be lost on refresh.</p>}
      {notice && <p className="admin-success" role="status">{notice}</p>}
      {section === 'dashboard' && <>
        <div className="admin-intro"><h2>Welcome to your workspace</h2><p>Monitor your flights and bookings in one place.</p></div>
        <div className="admin-metrics">
          {[['Total flights', data.flights.length, 'Flights in this workspace'], ['Enabled flights', data.flights.filter(f => f.active).length, 'Visible in this workspace'], ['Confirmed bookings', confirmed.length, 'Reservations in this workspace'], ['Available seats', Math.max(0, capacity - reserved), 'Across all listed flights']].map(([title, value, caption]) =>
            <article className="panel admin-metric" key={title}><p>{title}</p><strong>{value}</strong><span>{caption}</span></article>)}
        </div>
        <div className="admin-dashboard-grid"><section className="panel admin-quick"><div><h2>Manage flights</h2><p>Add flights, update fares and manage availability.</p></div><button className="button primary" onClick={() => navigate('flights')}>View flights</button></section>
          <section className="panel admin-quick"><div><h2>Demand forecast</h2><p>Forecast results will appear here when the model and historical booking data are connected.</p></div><button className="button" onClick={() => navigate('forecast')}>View forecast</button></section></div>
        <div className="admin-section-heading"><div><h2>Flight overview</h2><p>Current flights in the demo workspace.</p></div><button className="admin-link" onClick={() => navigate('flights')}>View all flights</button></div>
        <FlightTable flights={data.flights.slice(0, 4)} bookings={bookings.map(booking => ({ ...booking, passengers: booking.people.length }))} onEdit={f => { navigate('flights'); setEditing(f); }} onToggle={toggle} />
      </>}
      {section === 'flights' && <><div className="admin-section-heading"><div><h2>Flight management</h2><p>Add and maintain flight information.</p></div><button className="button primary" onClick={() => { setEditing(null); setAdding(true); setNotice(''); }}>Add flight</button></div>
        {(adding || editing) && <FlightForm key={editing?.id || 'new'} flight={editing} onSave={saveFlight} onCancel={() => { setAdding(false); setEditing(null); }} />}
        <label className="field admin-search">Search flights<input value={query} onChange={e => setQuery(e.target.value)} placeholder="Flight number, airline or city" /></label>
        <FlightTable flights={shownFlights} bookings={bookings.map(booking => ({ ...booking, passengers: booking.people.length }))} onEdit={f => { setAdding(false); setEditing(f); setNotice(''); }} onToggle={toggle} /></>}
      {section === 'seats' && <SeatsPage flights={data.flights} bookings={bookings} onEdit={flight => { navigate('flights'); setEditing(flight); }} />}
      {section === 'bookings' && <BookingsPage bookings={bookings} flights={data.flights} accounts={customerData.accounts} onCancel={onCancelBooking} />}
      {section === 'analytics' && <AnalyticsPage bookings={bookings} flights={data.flights} />}
      {section === 'forecast' && <ForecastPage flights={data.flights} forecasts={data.forecasts || []} />}
    </main>
  </div>;
}
