import React, { useEffect, useState } from 'react';

export function Toast({ message, clear }) {
  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(() => clear(''), 3500);
    return () => clearTimeout(timer);
  }, [message, clear]);
  return message && <div role="status" className="toast">{message}<button aria-label="Dismiss" onClick={() => clear('')}>×</button></div>;
}

export function Loading() {
  return <div role="status" className="container loading">Loading SmartFlight…<div /><div /><div /></div>;
}

export function Pages({ items, children, size = 8 }) {
  const [page, setPage] = useState(1);
  const total = Math.ceil(items.length / size);
  const current = Math.min(page, total || 1);
  return <>{children(items.slice((current - 1) * size, current * size))}
    {total > 1 && <nav className="pager" aria-label="Pagination">
      <button className="button" disabled={current === 1} onClick={() => setPage(current - 1)}>Previous</button>
      <span aria-live="polite">{current} / {total}</span>
      <button className="button" disabled={current === total} onClick={() => setPage(current + 1)}>Next</button>
    </nav>}</>;
}

export class PageError extends React.Component {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() {
    if (!this.state.failed) return this.props.children;
    return <main className="container" role="alert"><h1>We couldn’t open this page</h1>
      <p>Check your connection and try again.</p>
      <button className="button primary" onClick={() => window.location.reload()}>Reload page</button>
      <a className="button" href="./">Home</a></main>;
  }
}
