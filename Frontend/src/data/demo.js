// The backend can replace this tab-local storage when the API is ready.
const storageKey = 'smartflight.customer.v1';
const initialData = {
  accounts: [], userId: null, bookings: [], draft: null, reset: null, interests: {},
  search: { from: 'AMM', to: 'IST', date: '2027-01-15', passengers: 1 },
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

export function availableFlights(flights, bookings) {
  return flights.map(flight => {
    const used = bookings.filter(b => b.flightId === flight.id && b.status === 'Confirmed')
      .reduce((sum, b) => sum + b.people.length, 0);
    return { ...flight, seats: Math.max(0, flight.seats - used) };
  });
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
