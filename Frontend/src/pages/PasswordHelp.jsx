import React, { useState } from 'react';
import { passwordVerifier } from '../data/demo';
import { Notice } from '../components/Trip';

export function ForgotPassword({ accounts, onRequest, next }) {
  const [sent, setSent] = useState(false);
  const [link, setLink] = useState('');
  function submit(event) {
    event.preventDefault();
    const email = new FormData(event.currentTarget).get('email').trim().toLowerCase();
    const account = accounts.find(a => a.email === email);
    const reset = account ? { owner: account.id, token: crypto.randomUUID(), expires: Date.now() + 900000 } : null;
    onRequest(reset);
    setLink(reset ? '#/reset-password?token=' + reset.token + '&next=' + encodeURIComponent(next) : '');
    setSent(true);
  }
  return <section className="panel auth stack"><h1>Forgot password?</h1>
    <p className="muted">Enter the email you registered in this tab. The demo displays the reset link here.</p>
    <form className="stack" onSubmit={submit}><label className="field">Email address<input name="email" type="email" required /></label>
      <button className="button primary">Request reset link</button></form>
    {sent && <div className="info stack" role="status">{link ? <>
      <strong>Demo inbox</strong><span>This link is valid for 15 minutes.</span><a href={link}>Open password reset</a>
    </> : <span>No demo account uses this email in this tab.</span>}</div>}
    <a href={'#/login?next=' + encodeURIComponent(next)}>Back to sign in</a></section>;
}

export function ResetPassword({ reset, token, next, onReset }) {
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const back = '#/forgot-password?next=' + encodeURIComponent(next);
  if (!reset || reset.token !== token || reset.expires <= Date.now()) {
    return <Notice title="Reset link unavailable" href={back} action="Request another link">Open a fresh link from the demo inbox.</Notice>;
  }
  async function submit(event) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const password = fields.get('password');
    if (password !== fields.get('confirm')) return setError('The passwords must match.');
    setBusy(true);
    try {
      const salt = crypto.randomUUID();
      const verifier = await passwordVerifier(password, salt);
      onReset(reset, { salt, verifier });
    } catch {
      setError('Could not update the password. Please request a fresh link.');
    } finally {
      setBusy(false);
    }
  }
  return <section className="panel auth stack"><h1>Reset password</h1><p>Choose a new sample password of at least 8 characters.</p>
    <form className="stack" onSubmit={submit}>
      <label className="field">New password<input name="password" type="password" autoComplete="new-password" minLength={8} required /></label>
      <label className="field">Confirm new password<input name="confirm" type="password" autoComplete="new-password" required /></label>
      {error && <p className="form-error" role="alert">{error}</p>}
      <button className="button primary" disabled={busy}>Save new password</button>
    </form></section>;
}
