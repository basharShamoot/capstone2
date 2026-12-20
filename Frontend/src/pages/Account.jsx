import React, { useState } from 'react';
import { AccountLayout, PageHeading } from '../components/CustomerLayout';

export default function Account({ user, accounts, onSave }) {
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  function save(event) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const email = fields.get('email').trim().toLowerCase();
    setMessage('');
    if (accounts.some(account => account.id !== user.id && account.email === email)) {
      setError('Another demo account already uses this email.');
      return;
    }
    onSave({ ...user, email, firstName: fields.get('firstName').trim(), lastName: fields.get('lastName').trim(),
          name: fields.get('firstName').trim() + ' ' + fields.get('lastName').trim(), phone: fields.get('phone').trim() });
    setError('');
    setMessage('Account details saved.');
  }

  return <AccountLayout current="account" user={user}>
    <PageHeading title="My account" description="Keep your profile and booking contact details up to date." />
    <section className="panel profile-panel">
      <div className="section-heading"><h2>Personal information</h2><span className="small muted">Demo profile</span></div>
      <form onSubmit={save} className="stack" onChange={() => { setMessage(''); setError(''); }}>
        <div className="fields">
          <><label className="field">First name<input name="firstName" required pattern=".*\S.*" maxLength={50} autoComplete="given-name" defaultValue={user.firstName} /></label><label className="field">Last name<input name="lastName" required pattern=".*\S.*" maxLength={50} autoComplete="family-name" defaultValue={user.lastName} /></label></>
          <label className="field">Email address<input type="email" name="email" required defaultValue={user.email} autoComplete="email" /></label>
          <label className="field">Phone number (optional)<input type="tel" name="phone" pattern="\+?[0-9](?: *[0-9]){6,14}"
            title="Enter 7–15 digits, with optional spaces and a leading plus." defaultValue={user.phone} autoComplete="tel" /></label>
        </div>
        {error && <p className="feedback error" role="alert">{error}</p>}
        {message && <p className="feedback success" role="status">{message}</p>}
        <button className="button primary profile-save">Save changes</button>
      </form>
    </section>
    <section className="panel security-panel"><div><h2>Password</h2>
      <p className="muted">Use the demo reset flow to choose a new password.</p></div>
      <a className="button" href="#/forgot-password">Reset my password</a>
    </section>
  </AccountLayout>;
}
