import React from 'react';

// Small shared icons keep labels and controls visually consistent.
const paths = {
  plane: 'M22 2 9.6 9.6 2 7l-1 2 6.4 4.6L5 21l2 1 4.6-6.4L16 22l2-1-2.6-7.6L23 1Z',
  takeoff: 'M3 20h18M5 15l14-5M5 15l-2-4 2-1 4 3M12 12 9 5l2-1 6 7',
  landing: 'M3 20h18M4 10l15 5M4 10l1-4 2 1 1 5M14 13l-1-8 2 1 3 8',
  calendar: 'M5 5h14v16H5ZM8 2v6M16 2v6M5 10h14',
  user: 'M16 6a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM4 22v-3a8 8 0 0 1 16 0v3',
  pin: 'M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0ZM15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',
  search: 'M16 16l6 6M19 10a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z',
  menu: 'M3 6h18M3 12h18M3 18h18',
  close: 'm5 5 14 14M19 5 5 19',
};

export default function Icon({ name, className = '' }) {
  return <svg className={'icon ' + className} viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={paths[name]} />
  </svg>;
}
