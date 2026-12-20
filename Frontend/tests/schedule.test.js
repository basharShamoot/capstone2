import test from 'node:test';
import assert from 'node:assert/strict';
import { airports, schedule, describe, reservedSeats, passwordError, upcoming } from '../src/data/schedule.js';

test('Each sample flight has a unique identifier, known airports and a future departure', () => {
  const flights = schedule();
  assert.equal(new Set(flights.map(f => f.id)).size, flights.length);
  for (const flight of flights) {
    assert.ok(upcoming(flight));
    assert.ok(airports.some(a => a.code === flight.fromCode));
    assert.ok(airports.some(a => a.code === flight.toCode));
    assert.notEqual(flight.fromCode, flight.toCode);
    assert.ok(flight.capacity > 0 && flight.price > 0);
  }
});

test('Approval keeps seats held and cancellation releases them', () => {
  const request = { flightId: 'RJ201', status: 'Pending', people: [{}, {}] };
  const bookings = [request, { ...request, flightId: 'MS203' }];
  assert.equal(reservedSeats(bookings, 'RJ201'), 2);
  request.status = 'Confirmed';
  assert.equal(reservedSeats(bookings, 'RJ201'), 2);
  request.status = 'Cancelled';
  assert.equal(reservedSeats(bookings, 'RJ201'), 0);
});

test('Overnight flights use the arrival date for the duration', () => {
  const flight = { ...schedule()[0], date: '2027-01-01', arrivalDate: '2027-01-02', departure: '23:45', arrival: '01:15' };
  assert.equal(describe(flight, airports).duration, '1h 30m');
});

test('Registration and reset use the same password rules', () => {
  for (const value of ['shortA1', 'lowercase123', 'UPPERCASE123', 'NoDigits']) assert.ok(passwordError(value));
  assert.equal(passwordError('Example123'), undefined);
});
