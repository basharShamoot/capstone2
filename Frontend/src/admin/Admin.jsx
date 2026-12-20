import React, { useState } from 'react';
import { Pages } from '../components/Feedback';
import { day, upcoming, reservedSeats } from '../data/schedule';
import Airports from './Airports';
import { dateLabel } from '../data/demo';

import { BookingsPage, SeatsPage, AnalyticsPage, ForecastPage } from './AdminPages';

const menu = [
  ['dashboard', 'Overview'], ['flights', 'Flights'], ['airports', 'Airports'], ['bookings', 'Bookings'],
  ['seats', 'Seats'], ['analytics', 'Analytics'], ['forecast', 'Demand forecast'],
];

function FlightForm({ flight, airports, onSave, onCancel }) {
  const [values, setValues] = useState(flight || {
    id: '', airline: '', fromCode: airports.find(a => a.code === 'AMM')?.code || airports[0]?.code || '', toCode: airports.find(a => a.code === 'IST')?.code || airports[1]?.code || '', date: day(1),
    departure: '', arrival: '', price: '', capacity: '', active: true,
  });
  const [error, setError] = useState('');
  function change(event) {
    const { name, value } = event.target;
    setValues(previous => ({ ...previous, [name]: value, ...(name === 'date' ? {arrivalDate: value} : {}) }));
  }
  function submit(event) {
    event.preventDefault();
    const airline = values.airline.trim();
    const result = onSave({ ...values, id: values.id.trim().toUpperCase(), airline,
      airlineInitials: flight?.airline === airline ? flight.airlineInitials : airline.slice(0, 2).toUpperCase(),
      price: Number(values.price), capacity: Number(values.capacity) }, Boolean(flight));
    if (result) setError(result);
  }
  return <form className="panel admin-form" onSubmit={submit}>
    <h2>{flight ? 'Edit flight' : 'Add a flight'}</h2>
    <div className="admin-form-grid">
      <label className="field">Flight number<input name="id" required value={values.id} onChange={change} disabled={Boolean(flight)} pattern="[A-Za-z0-9]{2,20}" maxLength={20} /></label>
      <label className="field">Airline<input name="airline" required value={values.airline} onChange={change} maxLength={60} /></label>
      {['fromCode','toCode'].map(key => <label className="field" key={key}>{key === 'fromCode' ? 'From' : 'To'}
        <select name={key} value={values[key]} onChange={change} required>
          {airports.map(a => <option key={a.code} value={a.code}>{a.city} ({a.code})</option>)}
        </select></label>)}
      <label className="field">Departure date<input type="date" name="date" min={day()} required value={values.date} onChange={change} /></label>
      <label className="field">Departure time<input type="time" name="departure" required value={values.departure} onChange={change} /></label>
      <label className="field">Arrival time<input type="time" name="arrival" required value={values.arrival} onChange={change} /></label>
      <label className="field">Arrival date<input type="date" min={values.date} name="arrivalDate" required value={values.arrivalDate || values.date} onChange={change} /></label>
      <label className="field">Fare per passenger (JOD)<input type="number" min="0.01" max="999999" step="0.01" name="price" required value={values.price} onChange={change} /></label>
      <label className="field">Seat capacity<input type="number" min="1" max="1000" step="1" name="capacity" required value={values.capacity} onChange={change} /></label>
    </div>
    {error && <p className="form-error" role="alert">{error}</p>}
    <div className="admin-actions"><button className="button primary">Save flight</button><button type="button" className="button" onClick={onCancel}>Cancel</button></div>
  </form>;
}

function FlightTable({ flights, onEdit, onToggle, onDelete }) {
  return <div className="panel admin-table-wrap"><table className="admin-table">
    <thead><tr><th>Flight</th><th>Route</th><th>Departure</th><th>Fare</th><th>Status</th><th>Actions</th></tr></thead>
    <tbody>{flights.map(f => <tr key={f.id}>
      <td data-title="Flight"><strong>{f.id}</strong><small>{f.airline}</small></td><td data-title="Route">{f.fromCode} → {f.toCode}</td>
      <td data-title="Departure">{dateLabel(f.date)}<small>{f.departure}</small></td><td data-title="Fare">JOD {f.price}</td>
      <td data-title="Status"><span className={'admin-status ' + (f.active ? 'on' : 'off')}>{f.active ? 'Enabled' : 'Hidden'}</span></td>
      <td data-title="Actions"><div className="admin-actions">
        <button className="admin-link" onClick={() => onEdit(f)}>Edit</button>
        <button className="admin-link" onClick={() => onToggle(f)}>{f.active ? 'Hide' : 'Show'}</button>
        {onDelete && <button className="admin-link remove" onClick={() => onDelete(f)}>Delete</button>}
      </div></td>
    </tr>)}</tbody>
  </table>{!flights.length && <p className="admin-empty">No flights match your search.</p>}</div>;
}

export default function Admin({ data, update, notify, storageError, onStatus, onSignOut }) {
  const [section, setSection] = useState('dashboard');
  const [editing, setEditing] = useState(null);
  const [adding, setAdding] = useState(false);
  const [query, setQuery] = useState('');
  const { bookings, airports, flights } = data;
  function saveFlight(flight, isEdit) {
    if (!airports.some(a => a.code === flight.fromCode) || !airports.some(a => a.code === flight.toCode)) return 'Select two existing airports.';
    if (!flight.id || !flight.airline) return 'Complete all fields.';
    if (!upcoming(flight)) return 'Choose a departure in the future.';
    if ((flight.arrivalDate || flight.date) + flight.arrival <= flight.date + flight.departure)
      return 'Arrival must be after departure. Check the arrival date.';
    if (editing && bookings.some(b => b.flightId === flight.id) &&
      ['date','departure','arrival','arrivalDate','fromCode','toCode','airline'].some(k => editing[k] !== flight[k]))
      return 'This flight has bookings. Only its fare and capacity can change.';
    if (flight.fromCode === flight.toCode) return 'Departure and arrival airports must be different.';
    if (!isEdit && data.flights.some(item => item.id === flight.id)) return 'This flight number already exists.';
    const reserved = reservedSeats(bookings, flight.id);
    if (flight.capacity < reserved) return 'Capacity cannot be lower than the number of reserved seats.';
    const next = isEdit ? data.flights.map(item => item.id === flight.id ? flight : item) : [flight, ...data.flights];
    update({ flights: next });
    setQuery(''); setAdding(false); setEditing(null); notify(isEdit ? 'Flight updated.' : 'Flight added.');
    return '';
  }
  function remove(flight) {
    if (bookings.some(b => b.flightId === flight.id)) return notify('This flight has booking records. Hide it instead.');
    if (window.confirm('Delete flight ' + flight.id + '?')) {
      update({ flights: flights.filter(f => f.id !== flight.id) });
      setEditing(null);
      notify('Flight deleted.');
    }
  }
  function toggle(flight) {
    update({ flights: flights.map(f => f.id === flight.id ? { ...f, active: !f.active } : f) });
    setEditing(null);
    notify(flight.active ? 'Flight hidden from search.' : 'Flight visible in search.');
  }
  function navigate(page) { setSection(page); setQuery(''); setEditing(null); setAdding(false); window.scrollTo(0,0); }
  function edit(flight) { setEditing(flight); setAdding(false); window.scrollTo(0,0); }
  const shownFlights = data.flights.filter(f => (f.id + ' ' + f.airline + ' ' + f.from + ' ' + f.to).toLowerCase().includes(query.toLowerCase()));
  const confirmed = bookings.filter(b => b.status === 'Confirmed');
  const pending = bookings.filter(b => b.status === 'Pending');
  const available = flights.filter(f => f.active && upcoming(f)).reduce((total, f) => total + f.seats, 0);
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
      <p className="admin-demo-note">Changes appear on the customer site in this tab. Use sample data only.</p>
      {storageError && <p className="admin-alert" role="alert">Browser storage is unavailable. Changes will be lost on refresh.</p>}

      {section === 'dashboard' && <>
        <div className="admin-intro"><h2>Flight operations</h2><p>Review requests and manage upcoming departures.</p></div>
        <div className="admin-metrics">
          {[['Total flights', data.flights.length, 'Flights in this workspace'], ['Pending approval', pending.length, 'Seats held for review'], ['Confirmed bookings', confirmed.length, 'Approved requests'], ['Available seats', available, 'On visible upcoming flights']].map(([title, value, caption]) =>
            <article className="panel admin-metric" key={title}><p>{title}</p><strong>{value}</strong><span>{caption}</span></article>)}
        </div>
        <div className="admin-dashboard-grid"><section className="panel admin-quick"><div><h2>Manage flights</h2><p>Add flights, update fares and manage availability.</p></div><button className="button primary" onClick={() => navigate('flights')}>View flights</button></section>
          <section className="panel admin-quick"><div><h2>Booking requests</h2><p>{pending.length} awaiting a decision. Confirm a request or release its seats.</p></div><button className="button" onClick={() => navigate('bookings')}>Review bookings</button></section></div>
        <div className="admin-section-heading"><div><h2>Flight overview</h2><p>Current flights in the demo workspace.</p></div><button className="admin-link" onClick={() => navigate('flights')}>View all flights</button></div>
        <FlightTable flights={data.flights.slice(0, 4)} onEdit={f => { navigate('flights'); setEditing(f); }} onToggle={toggle} />
      </>}
      {section === 'flights' && <><div className="admin-section-heading"><div><h2>Flight management</h2><p>Add and maintain flight information.</p></div><button className="button primary" onClick={() => { setEditing(null); setAdding(true); window.scrollTo(0,0);  }}>Add flight</button></div>
        {(adding || editing) && <FlightForm airports={airports} key={editing?.id || 'new'} flight={editing} onSave={saveFlight} onCancel={() => { setAdding(false); setEditing(null); }} />}
        <label className="field admin-search">Search flights<input value={query} onChange={e => setQuery(e.target.value)} placeholder="Flight number, airline or city" /></label>
        <Pages key={query} items={shownFlights}>{rows => <FlightTable flights={rows} onEdit={edit} onToggle={toggle} onDelete={remove} />}</Pages>
      </>}
      {section === 'airports' && <Airports airports={airports} flights={flights} save={(list, message) => {
        const search = { ...data.search };
        if (!list.some(a => a.code === search.from)) search.from = list[0]?.code || '';
        if (!list.some(a => a.code === search.to)) search.to = list.find(a => a.code !== search.from)?.code || '';
        update({ airports: list, search }); notify(message);
      }} />}
      {section === 'seats' && <SeatsPage flights={data.flights} bookings={bookings} onEdit={flight => { navigate('flights'); setEditing(flight); }} />}
      {section === 'bookings' && <BookingsPage bookings={bookings} flights={data.flights} accounts={data.accounts} onStatus={onStatus} />}
      {section === 'analytics' && <AnalyticsPage bookings={bookings} flights={data.flights} />}
      {section === 'forecast' && <ForecastPage flights={data.flights} forecasts={data.forecasts || []} />}
    </main>
  </div>;
}
