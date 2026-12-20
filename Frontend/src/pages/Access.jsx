import React, { useState } from 'react';
import { passwordError, passwordVerifier } from '../data/demo';
import { AuthLayout } from '../components/CustomerLayout';
import PasswordField from '../components/PasswordField';

export default function Access({ register, accounts, next, onAccess, passwordUpdated }) {
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const target = '?next=' + encodeURIComponent(next);

  async function submit(event) {
    event.preventDefault();
    if (busy) return;
    const fields = new FormData(event.currentTarget);
    const email = fields.get('email').trim().toLowerCase();
    const password = fields.get('password');
    const existing = accounts.find(account => account.email === email);
    setBusy(true);
    setError('');
    try {
      if (register) {
        if (existing) throw new Error('This demo email is already registered. Sign in below.');
        if (passwordError(password)) throw new Error(passwordError(password));
        if (password !== fields.get('confirm')) throw new Error('The passwords must match.');
        const salt = crypto.randomUUID();
        const verifier = await passwordVerifier(password, salt);
        onAccess({ id: crypto.randomUUID(), firstName: fields.get('firstName').trim(), lastName: fields.get('lastName').trim(),
          name: fields.get('firstName').trim() + ' ' + fields.get('lastName').trim(), email, phone: '', salt, verifier });
      } else {
        if (!existing || await passwordVerifier(password, existing.salt) !== existing.verifier) {
          throw new Error('Email or password does not match a demo account in this tab.');
        }
        onAccess(existing);
      }
    } catch (error) {
      setError(error.message);
    } finally {
      setBusy(false);
    }
  }

  return <AuthLayout title={register ? 'Create your account' : 'Welcome back'}
    description={register ? 'Keep your bookings and flight suggestions in one place.' : 'Sign in to continue your next journey.'}>
    <div className="auth-tabs" aria-label="Account access">
      <a href={'#/login' + target} aria-current={!register ? 'page' : undefined} className={!register ? 'active' : ''}>Sign in</a>
      <a href={'#/register' + target} aria-current={register ? 'page' : undefined} className={register ? 'active' : ''}>Create account</a>
    </div>
    {passwordUpdated && <p className="feedback success" role="status">Password updated. Sign in with your new password.</p>}
    {next === 'passengers' && <p className="feedback">Your flight selection is saved. Sign in to continue booking.</p>}
    <form onSubmit={submit} className="stack auth-form" aria-busy={busy}>
      {register && <><label className="field">First name<input name="firstName" required pattern=".*\S.*" maxLength={50} autoComplete="given-name" /></label><label className="field">Last name<input name="lastName" required pattern=".*\S.*" maxLength={50} autoComplete="family-name" /></label></>}
      <label className="field">Email address<input name="email" type="email" required autoComplete="email" placeholder="traveler@example.com" /></label>
      <PasswordField label="Password" name="password" minLength={register ? 8 : 1}
        autoComplete={register ? 'new-password' : 'current-password'} />
      {register ? <>
        <p className="small muted">Use a sample password with at least 8 characters, including uppercase, lowercase and a number.</p>
        <PasswordField label="Confirm password" name="confirm" />
      </> : <a className="auth-forgot" href={'#/forgot-password' + target}>Forgot password?</a>}
      {error && <p className="feedback error" role="alert">{error}</p>}
      <button className="button primary" type="submit" disabled={busy}>
        {busy ? 'Please wait…' : register ? 'Create account' : 'Sign in'}
      </button>
    </form>
    <p className="small muted auth-demo">Demo account · Use a sample email and password. Saved for this browser tab.</p>
  </AuthLayout>;
}
