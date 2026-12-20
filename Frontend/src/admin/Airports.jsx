import React, { useState } from 'react';
import { Pages } from '../components/Feedback';

export default function Airports({ airports, flights, save }) {
  const [editing, edit] = useState(null);
  const [query, search] = useState('');
  const [error, fail] = useState('');
  const linked = code => flights.some(f => f.fromCode === code || f.toCode === code);
  const shown = airports.filter(a => Object.values(a).join(' ').toLowerCase().includes(query.trim().toLowerCase()));

  function open(item) {
    edit(item);
    fail('');
  }
  function submit(e) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const airport = Object.fromEntries([...form].map(([k, value]) => [k, value.trim()]));
    airport.code = airport.code.toUpperCase();
    if (airports.some(a => a.code === airport.code && a !== editing)) return fail('That airport code is already in use.');
    save(editing.code ? airports.map(a => a === editing ? airport : a) : [airport, ...airports], 'Airport saved.');
    search('');
    open(null);
  }
  function remove(a) {
    if (linked(a.code)) return fail('This airport has scheduled flights. Remove those flights first.');
    if (window.confirm('Delete ' + a.name + '?')) {
      save(airports.filter(item => item !== a), 'Airport deleted.');
      open(null);
    }
  }

  return <div className="admin-page-stack">
    <div className="admin-section-heading"><div><h2>Airport directory</h2><p>Manage the locations used in flight search.</p></div>
      <button className="button primary" onClick={() => open({})}>Add airport</button></div>
    {editing && <form key={editing.code || 'new'} className="panel admin-form" onSubmit={submit}>
      <h2>{editing.code ? 'Edit airport' : 'New airport'}</h2>
      <div className="admin-form-grid">{Object.entries({ code:'IATA code', name:'Airport name', city:'City', country:'Country' }).map(([key, label]) =>
        <label className="field" key={key}>{label}<input name={key} defaultValue={editing[key]} required
          readOnly={key === 'code' && !!editing.code && linked(editing.code)}
          maxLength={key === 'code' ? 3 : 100} pattern={key === 'code' ? '[A-Za-z]{3}' : '.*\\S.*'} /></label>)}</div>
      {linked(editing.code) && <p>Airport codes are locked while linked to flights.</p>}
      <div className="admin-actions"><button className="button primary">Save airport</button>
        <button type="button" className="button" onClick={() => open(null)}>Cancel</button></div>
    </form>}
    {error && <p role="alert" className="form-error">{error}</p>}
    <label className="field admin-search">Search airports<input value={query} onChange={e => search(e.target.value)} placeholder="City, airport or code" /></label>
    <Pages items={shown} key={query}>{rows => <div className="panel admin-table-wrap">
      <table className="admin-table"><thead><tr><th>Code</th><th>Airport</th><th>City</th><th>Country</th><th>Actions</th></tr></thead>
        <tbody>{rows.map(a => <tr key={a.code}><td data-title="Code"><strong>{a.code}</strong></td><td data-title="Airport">{a.name}</td><td data-title="City">{a.city}</td><td data-title="Country">{a.country}</td>
          <td data-title="Actions"><div className="admin-actions"><button className="admin-link" onClick={() => open(a)}>Edit</button>
            <button className="admin-link remove" onClick={() => remove(a)}>Delete</button></div></td></tr>)}</tbody></table>
      {!rows.length && <p className="admin-empty">No matching airports.</p>}
    </div>}</Pages>
  </div>;
}
