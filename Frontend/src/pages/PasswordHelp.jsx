import React, { useState } from 'react';
import { passwordError, passwordVerifier } from '../data/demo';
import { AuthLayout } from '../components/CustomerLayout';
import { Notice } from '../components/Trip';
import PasswordField from '../components/PasswordField';

export function ForgotPassword({ accounts, onRequest, next }) {
  const [sent, setSent] = useState(false);
  const [link, setLink] = useState('');

  function submit(event) {
    event.preventDefault();
    const email = new FormData(event.currentTarget).get('email').trim().toLowerCase();
    const account = accounts.find(item => item.email === email);
    const reset = account ? { owner: account.id, token: crypto.randomUUID(), expires: Date.now() + 900000 } : null;
    onRequest(reset);
    setLink(reset ? '#/reset-password?token=' + reset.token + '&next=' + encodeURIComponent(next) : '');
    setSent(true);
  }

  return <AuthLayout title="Forgot password?" description="Enter the email you used for your demo account.">
    <form className="stack" onSubmit={submit}>
      <label className="field">Email address<input name="email" type="email" autoComplete="email" required placeholder="traveler@example.com" /></label>
      <button className="button primary">Request reset link</button>
    </form>
    {sent && <div className="feedback stack" role="status">{link ? <>
      <strong>Your demo reset link is ready</strong>
      <p className="small">Open the link below within 15 minutes to choose a new password.</p>
      <a className="button" href={link}>Open password reset</a>
    </> : <p>No demo account uses this email in this tab. Check the address or create an account.</p>}</div>}
    <a className="auth-back" href={'#/login?next=' + encodeURIComponent(next)}>Back to sign in</a>
    <p className="small muted auth-demo">The demo displays the link here in place of sending an email.</p>
  </AuthLayout>;
}

export function ResetPassword({ reset, token, next, onReset }) {
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  if (!reset || reset.token !== token || reset.expires <= Date.now()) {
    return <Notice title="Reset link unavailable" href={'#/forgot-password?next=' + encodeURIComponent(next)} action="Request another link">
      Open a fresh link from the demo reset page.</Notice>;
  }

  async function submit(event) {
    event.preventDefault();
    if (busy) return;
    const fields = new FormData(event.currentTarget);
    const password = fields.get('password');
    if (passwordError(password)) return setError(passwordError(password));
    if (password !== fields.get('confirm')) return setError('The passwords must match.');
    setBusy(true);
    setError('');
    try {
      const salt = crypto.randomUUID();
      const verifier = await passwordVerifier(password, salt);
      onReset(reset, { salt, verifier });
    } catch {
      setError('This reset link could not be used. Request a fresh link and try again.');
    } finally {
      setBusy(false);
    }
  }

  return <AuthLayout title="Reset password" description="Choose a new sample password for your account.">
    <form className="stack" onSubmit={submit} aria-busy={busy}>
      <PasswordField label="New password" name="password" />
      <PasswordField label="Confirm new password" name="confirm" />
      <p className="small muted">Use at least 8 characters, including uppercase, lowercase and a number.</p>
      {error && <p className="feedback error" role="alert">{error}</p>}
      <button className="button primary" disabled={busy}>{busy ? 'Saving…' : 'Save new password'}</button>
    </form>
    <a className="auth-back" href={'#/login?next=' + encodeURIComponent(next)}>Back to sign in</a>
  </AuthLayout>;
}
