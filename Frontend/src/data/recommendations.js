// A transparent preview ranking. The Python recommendation service will replace it.
export function getRecommendations(flights, interests = {}, bookings = []) {
  const scores = { ...interests };
  for (const booking of bookings.filter(item => item.status === 'Confirmed')) {
    const flight = flights.find(item => item.id === booking.flightId);
    if (flight) scores[flight.toCode] = (scores[flight.toCode] || 0) + 3;
  }
  const today = new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  const booked = new Set(bookings.filter(b => b.status !== 'Cancelled').map(b => b.flightId));
  const seen = new Set();
  return flights
    .filter(flight => !booked.has(flight.id) && flight.seats > 0 && flight.date >= today)
    .sort((first, second) => (scores[second.toCode] || 0) - (scores[first.toCode] || 0) || first.price - second.price)
    .filter(flight => {
      const route = flight.fromCode + flight.toCode;
      if (seen.has(route)) return false;
      seen.add(route);
      return true;
    })
    .map(flight => ({
      flight,
      reason: (scores[flight.toCode] || 0) > (interests[flight.toCode] || 0)
        ? 'You booked a trip to ' + flight.to
        : interests[flight.toCode] ? 'You explored ' + flight.to : 'Lowest available fare on this route',
    }));
}
