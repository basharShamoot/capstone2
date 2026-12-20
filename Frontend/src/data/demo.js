export { passwordError } from './schedule';
import { airports, day, describe, reservedSeats, schedule } from './schedule';
// The backend can replace this tab-local storage when the API is ready.
const storageKey = 'smartflight.shared.v2';
const initialData = {
  airports, flights: schedule(), events: [], accounts: [], userId: null, bookings: [], draft: null, reset: null, interests: {},
  search: { from: 'AMM', to: 'IST', date: day(1), passengers: 1 },
};

export function loadDemo() {
  try {
    return { ...initialData, ...JSON.parse(sessionStorage.getItem(storageKey)) };
  } catch {
    return initialData;
  }
}

export function saveDemo(data) {
  sessionStorage.setItem(storageKey, JSON.stringify(data));
}

export function availableFlights(flights, bookings, airports) {
  return flights.map(f => ({
    ...describe(f, airports), seats: Math.max(0, f.capacity - reservedSeats(bookings, f.id)),
  }));
}

export function fareTotal(price, count) {
  return Math.round(price * 100) * count / 100;
}

export function dateLabel(date) {
  return new Date(date + 'T12:00:00').toLocaleDateString('en-GB', {
    day: 'numeric', month: 'short', year: 'numeric',
  });
}

// Password fields use sample values. Only a salted verifier is kept in the demo tab.
export async function passwordVerifier(password, salt) {
  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey('raw', encoder.encode(password), 'PBKDF2', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits({
    name: 'PBKDF2', salt: encoder.encode(salt), iterations: 100000, hash: 'SHA-256',
  }, key, 256);
  return Array.from(new Uint8Array(bits), byte => byte.toString(16).padStart(2, '0')).join('');
}

export function newDraft(flight, count, owner) {
  return {
    id: 'SF-' + crypto.randomUUID().slice(0, 8).toUpperCase(),
    owner, flightId: flight.id, price: flight.price, reviewed: false,
    people: Array.from({ length: count }, () => ({ first: '', last: '', birth: '', nationality: '' })),
    email: '', phone: '',
  };
}
