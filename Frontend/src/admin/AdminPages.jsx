import { Pages } from '../components/Feedback';
import { upcoming, reservedSeats, day } from '../data/schedule';
import React, { useState } from 'react';
import { dateLabel, fareTotal } from '../data/demo';
import { AuthLayout } from '../components/CustomerLayout';
import Header from '../components/Header';
import Footer from '../components/Footer';

export function AdminSignIn({ onEnter }) {
  const [error, setError] = useState('');
  function submit(event) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    if (fields.get('email').trim().toLowerCase() !== 'admin@example.com' || fields.get('password') !== 'DemoFlight27')
      return setError('Use the demo credentials shown above.');
    onEnter();
  }
  return <>
    <Header page="admin" />
    <main className="container admin-login-page">
      <AuthLayout title="Admin sign in" description="Sign in to explore the management workspace.">
        <p className="feedback">Local demo only · admin@example.com / DemoFlight27</p>
        <form className="admin-login-form" onSubmit={submit}>
          <label className="field">Email address<input type="email" name="email" required placeholder="admin@example.com" autoComplete="username" /></label>
          <label className="field">Password<input type="password" name="password" required minLength={1} autoComplete="current-password" /></label>
          {error && <p role="alert" className="form-error">{error}</p>}
          <button className="button primary">Sign in to demo</button>
        </form>
        <a className="auth-back" href="#/home">Return to customer website</a>
      </AuthLayout>
    </main>
    <Footer />
  </>;
}

export function BookingsPage({ bookings, flights, accounts, onStatus }) {
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState('All');
  const [selected, setSelected] = useState(null);
  const [confirming, setConfirming] = useState(false);
  const selectedBooking = bookings.find(item => item.id === selected);
  const selectedFlight = flights.find(f => f.id === selectedBooking?.flightId);
  const shown = bookings.filter(booking => {
    const flight = flights.find(item => item.id === booking.flightId);
    const text = [booking.id, booking.email, booking.flightId, flight?.to, flight?.from].join(' ').toLowerCase();
    return text.includes(query.toLowerCase()) && (status === 'All' || booking.status === status);
  });
  return <div className="admin-page-stack">
    <div className="admin-section-heading"><div><h2>Booking management</h2><p>Search reservations and review their details.</p></div><span className="admin-count">{shown.length} shown</span></div>
    <div className="panel admin-filter-row">
      <label className="field">Search bookings<input value={query} onChange={event => setQuery(event.target.value)} placeholder="Reference, email, flight or city" /></label>
      <label className="field">Status<select value={status} onChange={event => setStatus(event.target.value)}><option>All</option><option>Pending</option><option>Confirmed</option><option>Cancelled</option></select></label>
    </div>
    {selectedBooking && <section className="panel admin-detail">
      <div className="admin-section-heading"><div><h2>Booking {selectedBooking.id}</h2><p>{selectedBooking.status} · {selectedBooking.flightId}</p></div>
        <button className="button" onClick={() => { setSelected(null); setConfirming(false); }}>Close details</button></div>
      <div className="admin-detail-grid"><div><span>Customer</span><strong>{accounts.find(a => a.id === selectedBooking.owner)?.name || 'Demo customer'}</strong></div>
        <div><span>Contact</span><strong>{selectedBooking.email}</strong><p>{selectedBooking.phone}</p></div>
        <div><span>Passengers</span><strong>{selectedBooking.people.length}</strong></div>
        <div><span>Total fare</span><strong>JOD {fareTotal(selectedBooking.price, selectedBooking.people.length)}</strong></div></div>
      <h3>Travelers</h3><ul className="admin-travelers">{selectedBooking.people.map((person, index) =>
        <li key={index}>{person.first} {person.last} <span className="muted">· {person.nationality}</span></li>)}</ul>
      <p>{selectedFlight.from} → {selectedFlight.to} · {dateLabel(selectedFlight.date)} · {selectedFlight.departure}</p>
      {selectedBooking.status === 'Pending' && upcoming(selectedFlight) && !confirming &&
        <button className="button primary" onClick={() => onStatus(selectedBooking.id, 'Confirmed')}>Confirm booking</button>}
      {selectedBooking.status !== 'Cancelled' && upcoming(selectedFlight) && (confirming ? <div className="admin-confirm"><p>Cancel this demo booking and return its seats?</p>
        <div className="admin-actions"><button className="button danger" onClick={() => { onStatus(selectedBooking.id, 'Cancelled'); setConfirming(false); }}>Yes, cancel booking</button>
          <button className="button" onClick={() => setConfirming(false)}>Keep booking</button></div></div>
        : <button className="button" onClick={() => setConfirming(true)}>Cancel reservation</button>)}
    </section>}
    <Pages key={query + status} items={shown}>{rows => <div className="panel admin-table-wrap"><table className="admin-table"><thead><tr><th>Reference</th><th>Customer</th><th>Flight</th><th>Travelers</th><th>Total</th><th>Status</th><th>Details</th></tr></thead>
      <tbody>{rows.map(booking => <tr key={booking.id}><td data-title="Reference"><strong>{booking.id}</strong></td><td data-title="Customer">{booking.email}</td><td data-title="Flight">{booking.flightId}</td>
        <td data-title="Travelers">{booking.people.length}</td><td data-title="Total">JOD {fareTotal(booking.price, booking.people.length)}</td>
        <td data-title="Status"><span className={'admin-status ' + (booking.status === 'Confirmed' ? 'on' : booking.status === 'Pending' ? 'pending' : 'off')}>{booking.status}</span></td>
        <td data-title="Details"><button className="admin-link" onClick={() => { window.scrollTo(0,0); setSelected(booking.id); setConfirming(false); }}>View details</button></td></tr>)}</tbody></table>
      {!shown.length && <div className="admin-empty"><h2>{bookings.length ? 'No bookings match your filters' : 'No bookings yet'}</h2>
        <p>{bookings.length ? 'Try another search or status.' : 'Complete a sample customer booking in this tab to see it here.'}</p></div>}
    </div>}</Pages>
  </div>;
}

export function SeatsPage({ flights, bookings, onEdit }) {
  const [query, setQuery] = useState('');
  const shown = flights.filter(f => [f.id, f.from, f.to, f.airline].join(' ').toLowerCase().includes(query.toLowerCase()));
  return <div className="admin-page-stack"><div className="admin-section-heading"><div><h2>Seat availability</h2><p>Compare capacity with held and confirmed seats for each flight.</p></div></div>
    <label className="field admin-search">Find a flight<input value={query} onChange={event => setQuery(event.target.value)} placeholder="Flight, airline or city" /></label>
    <Pages key={query} items={shown} size={6}>{rows => <div className="admin-seat-grid">{rows.map(flight => {
      const reserved = reservedSeats(bookings, flight.id);
      const remaining = Math.max(0, flight.capacity - reserved);
      const percent = flight.capacity ? Math.min(100, Math.round(reserved / flight.capacity * 100)) : 0;
      return <article className="panel admin-seat-card" key={flight.id}><div className="admin-seat-title"><div><h3>{flight.fromCode} → {flight.toCode}</h3><p className="small muted">{flight.id} · {dateLabel(flight.date)}</p></div>
        <span className="admin-status on">{remaining} available</span></div>
        <div className="seat-progress" role="progressbar" aria-label={'Seats reserved on ' + flight.id} aria-valuenow={reserved} aria-valuemin="0" aria-valuemax={Math.max(flight.capacity, reserved, 1)}>
          <span style={{ width: percent + '%' }} /></div>
        <div className="admin-seat-values"><span>Capacity <strong>{flight.capacity}</strong></span><span>Reserved <strong>{reserved}</strong></span><span>Available <strong>{remaining}</strong></span></div>
        <button className="admin-link" onClick={() => onEdit(flight)}>Edit capacity</button>
      </article>;
    })}</div>}</Pages>
    {!shown.length && <div className="panel admin-empty"><h2>No matching flights</h2><p>Try another flight number or city.</p></div>}
  </div>;
}

export function AnalyticsPage({ bookings, flights }) {
  const [destination, setDestination] = useState('All');
  const destinations = [...new Set(flights.map(f => f.to))].sort();
  const [month, setMonth] = useState('');
  const filtered = bookings.filter(b => {
    if (month && !b.createdAt?.startsWith(month)) return false;
    const flight = flights.find(f => f.id === b.flightId);
    return destination === 'All' || flight?.to === destination;
  });
  const confirmed = filtered.filter(b => b.status === 'Confirmed');
  const grouped = destinations.map(city => ({ city, count: confirmed.filter(b => flights.find(f => f.id === b.flightId)?.to === city).length }))
    .filter(row => destination === 'All' || row.city === destination);
  const max = Math.max(1, ...grouped.map(row => row.count));
  const revenue = confirmed.reduce((sum, booking) => sum + fareTotal(booking.price, booking.people.length), 0);
  return <div className="admin-page-stack"><div className="admin-section-heading"><div><h2>Booking analytics</h2><p>Explore the bookings currently saved in this demo tab.</p></div>
    <label className="field admin-inline-filter">Booking month (UTC)<input type="month" value={month} onChange={e => setMonth(e.target.value)} /></label>
    <label className="field admin-inline-filter">Destination<select value={destination} onChange={event => setDestination(event.target.value)}><option>All</option>{destinations.map(city => <option key={city}>{city}</option>)}</select></label></div>
    <div className="admin-metrics analytics-metrics"><article className="panel admin-metric"><p>Confirmed bookings</p><strong>{confirmed.length}</strong><span>For selected destination</span></article>
      <article className="panel admin-metric"><p>Passengers booked</p><strong>{confirmed.reduce((n, b) => n + b.people.length, 0)}</strong><span>Confirmed travelers</span></article>
      <article className="panel admin-metric"><p>Confirmed fare total</p><strong>JOD {fareTotal(revenue, 1)}</strong><span>Demo booking value</span></article></div>
    <section className="panel admin-chart"><h2>Booking status</h2>
      <div className="status-bars">{['Pending','Confirmed','Cancelled'].map(status => {
        const count = filtered.filter(b => b.status === status).length;
        return <div key={status} className={'admin-bar-row ' + status.toLowerCase()}><span>{status}</span>
          <div className="admin-bar-track"><span style={{width: count * 100 / (filtered.length || 1) + '%'}} /></div><strong>{count}</strong></div>;
      })}</div>
    </section>
    <section className="panel admin-chart"><h2>Bookings by destination</h2><p className="small muted">Confirmed bookings for the selected destination.</p>
      {!confirmed.length ? <div className="admin-empty"><h3>No booking data to display</h3><p>Try another destination or create a demo booking in the customer website.</p></div>
        : <div className="admin-bars">{grouped.map(row => <div className="admin-bar-row" key={row.city}><span>{row.city}</span>
          <div className="admin-bar-track"><span style={{ width: row.count / max * 100 + '%' }} /></div><strong>{row.count}</strong></div>)}</div>}
    </section>
  </div>;
}

export function ForecastPage({ flights, forecasts = [] }) {
  const [destination, setDestination] = useState('');
  const [period, setPeriod] = useState('');
  const [requested, setRequested] = useState(false);
  const [preview, setPreview] = useState(false);
  const destinations = [...new Set(flights.map(f => f.to))].sort();
  function submit(event) { event.preventDefault(); setPreview(false); setRequested(true); }
  const result = forecasts.find(item => item.destination === destination && item.period === period);
  return <div className="admin-page-stack"><div className="admin-section-heading"><div><h2>Demand forecast</h2><p>Choose a destination and month to review expected demand.</p></div></div>
    <form className="panel admin-forecast-form" onSubmit={submit}>
      <label className="field">Destination<select required value={destination} onChange={event => { setDestination(event.target.value); setRequested(false); setPreview(false); }}><option value="">Choose destination</option>{destinations.map(city => <option key={city}>{city}</option>)}</select></label>
      <label className="field">Month<input type="month" min={day().slice(0,7)} required value={period} onChange={event => { setPeriod(event.target.value); setRequested(false); setPreview(false); }} /></label>
      <button className="button primary">View forecast</button>
    </form>
    <button className="admin-link" onClick={() => setPreview(!preview)}>{preview ? 'Close sample chart' : 'Preview a sample comparison'}</button>
    {preview ? <section className="panel admin-chart"><h2>Istanbul · Sample comparison</h2>
      <p className="muted">Illustrative monthly booking counts only. These are not model results.</p>
      {[['Previous', 84], ['Forecast', 105]].map(([label, count]) =>
        <div key={label} className="admin-bar-row"><span>{label}</span>
          <div className="admin-bar-track"><span style={{width: count / 105 * 100 + '%'}} /></div><strong>{count}</strong></div>)}
    </section> : requested && result ? <section className="panel admin-chart" role="status"><h2>{result.destination} · {result.period}</h2>
      <p className="muted">Predicted bookings for the selected month</p>
      <div className="admin-bar-row"><span>Forecast</span><div className="admin-bar-track"><span style={{ width: '100%' }} /></div><strong>{result.predictedBookings}</strong></div>
      <p className="small muted">Updated {result.updatedAt}</p>
    </section> : <div className="panel admin-empty" role="status"><div className="admin-forecast-icon" aria-hidden="true">↗</div>
      <h2>{requested ? 'No forecast available' : 'Choose a destination and month'}</h2>
      <p>{requested ? 'Forecasts for ' + destination + ' will appear here after historical booking data and the Python model are connected.' : 'Forecast results and comparisons will appear here when the model is connected.'}</p>
    </div>}
  </div>;
}
