// A transparent preview ranking. The Python recommendation service will replace it.
export function getRecommendations(flights, interests = {}, bookings = []) {
  const scores = { ...interests };
  for (const booking of bookings.filter(item => item.status === 'Confirmed')) {
    const flight = flights.find(item => item.id === booking.flightId);
    if (flight) scores[flight.toCode] = (scores[flight.toCode] || 0) + 3;
  }
  const today = new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  return flights
    .filter(flight => flight.seats > 0 && flight.date >= today)
    .sort((first, second) => (scores[second.toCode] || 0) - (scores[first.toCode] || 0) || first.price - second.price)
    .map(flight => ({
      flight,
      reason: scores[flight.toCode] ? 'Based on your interest in ' + flight.to : 'Explore ' + flight.to,
    }));
}
