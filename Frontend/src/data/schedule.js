export const airports = [
  { code: 'AMM', name: 'Queen Alia International', city: 'Amman', country: 'Jordan' },
  { code: 'IST', name: 'Istanbul Airport', city: 'Istanbul', country: 'Türkiye' },
  { code: 'CAI', name: 'Cairo International', city: 'Cairo', country: 'Egypt' },
  { code: 'DXB', name: 'Dubai International', city: 'Dubai', country: 'United Arab Emirates' },
];

export function day(offset = 0) {
  const date = new Date();
  date.setDate(date.getDate() + offset);
  return new Date(date.getTime() - date.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
}

// Demo clock uses the browser's time zone for all departures.
export function upcoming(flight) {
  return new Date(flight.date + 'T' + flight.departure).getTime() > Date.now();
}

export function schedule() {
  const routes = [
    ['RJ', 'Royal Jordanian', 'AMM', 'IST', '09:30', '12:00', 185],
    ['TK', 'Turkish Airlines', 'AMM', 'IST', '18:15', '20:50', 210],
    ['MS', 'EgyptAir', 'AMM', 'CAI', '14:00', '15:30', 140],
    ['EK', 'Emirates', 'AMM', 'DXB', '08:00', '11:00', 230],
    ['RJ', 'Royal Jordanian', 'IST', 'AMM', '13:30', '16:00', 180],
    ['MS', 'EgyptAir', 'CAI', 'AMM', '16:30', '18:00', 135],
    ['EK', 'Emirates', 'DXB', 'AMM', '15:00', '18:00', 215],
  ];
  return [1, 3, 7, 10, 14, 21, 28].flatMap((offset, week) =>
    routes.map(([airlineInitials, airline, fromCode, toCode, departure, arrival, fare], index) => ({
      id: airlineInitials + (201 + week * 10 + index), airline, airlineInitials, fromCode, toCode,
      date: day(offset), departure, arrival, price: fare + week * 4,
      capacity: 12 + index * 2, active: true,
    })));
}

export function describe(f, airports) {
  const city = code => airports.find(a => a.code === code)?.city || code;
  const minutes = (new Date((f.arrivalDate || f.date) + 'T' + f.arrival) - new Date(f.date + 'T' + f.departure)) / 60000;
  return { ...f, from: city(f.fromCode), to: city(f.toCode),
    duration: Math.floor(minutes / 60) + 'h ' + (minutes % 60) + 'm' };
}

export function reservedSeats(bookings, id) {
  return bookings.filter(b => b.flightId === id && b.status !== 'Cancelled')
    .reduce((total, b) => total + b.people.length, 0);
}

export function passwordError(value) {
  if (value.length < 8 || !/[a-z]/.test(value) || !/[A-Z]/.test(value) || !/[0-9]/.test(value))
    return 'Use at least 8 characters with an uppercase letter, a lowercase letter and a number.';
}
