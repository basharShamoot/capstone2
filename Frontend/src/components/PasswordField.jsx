import React, { useState } from 'react';

export default function PasswordField({ label, name, minLength = 8, autoComplete = 'new-password' }) {
  const [visible, setVisible] = useState(false);
  return <div className="field">
    <label htmlFor={name}>{label}</label>
    <div className="password-control">
      <input id={name} name={name} type={visible ? 'text' : 'password'} required minLength={minLength} autoComplete={autoComplete} />
      <button type="button" onClick={() => setVisible(!visible)}
        aria-label={(visible ? 'Hide ' : 'Show ') + label.toLowerCase()} aria-pressed={visible}>
        {visible ? 'Hide' : 'Show'}
      </button>
    </div>
  </div>;
}
