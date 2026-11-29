import React, { useState } from 'react';

export default function Account({ user, accounts, onSave }) {
  const [message, setMessage] = useState('');
  function save(event) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const email = fields.get('email').trim().toLowerCase();
    if (accounts.some(a => a.id !== user.id && a.email === email)) {
      return setMessage('Another demo account already uses this email.');
    }
    onSave({ ...user, email, name: fields.get('name').trim(), phone: fields.get('phone').trim() });
    setMessage('Account details saved.');
  }
  return <section className="panel auth stack"><h1>My account</h1><p>Manage your demo profile and booking contact details.</p>
    <form onSubmit={save} className="stack">
      <label className="field">Full name<input name="name" required defaultValue={user.name} pattern=".*\S.*" maxLength={80} /></label>
      <label className="field">Email address<input type="email" name="email" required defaultValue={user.email} /></label>
      <label className="field">Phone (optional)<input type="tel" name="phone" pattern="\+?[0-9](?: *[0-9]){6,14}" defaultValue={user.phone} /></label>
      <button className="button primary">Save changes</button>
      {message && <p role="status">{message}</p>}
    </form><a href="#/forgot-password">Reset my password</a>
  </section>;
}
