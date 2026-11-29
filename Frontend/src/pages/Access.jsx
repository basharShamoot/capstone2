import React, { useState } from 'react';
import { passwordVerifier } from '../data/demo';

// Sign-in and registration share the same small form.
export default function Access({ register, accounts, next, onAccess }) {
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const target = '?next=' + encodeURIComponent(next);
  async function submit(event) {
    event.preventDefault();
    if (busy) return;
    const fields = new FormData(event.currentTarget);
    const email = fields.get('email').trim().toLowerCase();
    const password = fields.get('password');
    const existing = accounts.find(a => a.email === email);
    setBusy(true);
    setError('');
    try {
      if (register) {
        if (existing) throw new Error('This demo email is already registered. Sign in below.');
        if (password !== fields.get('confirm')) throw new Error('The passwords must match.');
        const salt = crypto.randomUUID();
        const verifier = await passwordVerifier(password, salt);
        onAccess({ id: crypto.randomUUID(), name: fields.get('name').trim(), email, phone: '', salt, verifier });
      } else {
        if (!existing || await passwordVerifier(password, existing.salt) !== existing.verifier) {
          throw new Error('Email or password does not match a demo account in this tab.');
        }
        onAccess(existing);
      }
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  }
  return <section className="panel auth stack">
    <h1>{register ? 'Create your account' : 'Welcome back'}</h1>
    <p className="muted">Use a sample email and password. Demo accounts are saved in this tab.</p>
    {next === 'passengers' && <p className="info">Your flight selection is saved. Sign in to continue booking.</p>}
    <form onSubmit={submit} className="stack">
      {register && <label className="field">Full name<input name="name" required pattern=".*\S.*" maxLength={80} /></label>}
      <label className="field">Email address<input name="email" type="email" required placeholder="traveler@example.com" /></label>
      <label className="field">Password<input name="password" type="password" required minLength={register ? 8 : 1}
        autoComplete={register ? 'new-password' : 'current-password'} /></label>
      {register && <><p className="small muted">Use at least 8 characters.</p>
        <label className="field">Confirm password<input name="confirm" type="password" autoComplete="new-password" required /></label></>}
      {error && <p className="form-error" role="alert">{error}</p>}
      <button className="button primary" disabled={busy}>{register ? 'Create account' : 'Sign in'}</button>
    </form>
    {!register && <a href={'#/forgot-password' + target}>Forgot password?</a>}
    <p>{register ? 'Already registered? ' : 'New to SmartFlight? '}
      <a href={(register ? '#/login' : '#/register') + target}>{register ? 'Sign in' : 'Create a demo account'}</a></p>
  </section>;
}
