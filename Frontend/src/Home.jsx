import React from 'react';
import Hero from './components/Hero';
import SearchForm from './components/SearchForm';
import DestinationCard from './components/DestinationCard';
import RecommendedFlights from './components/RecommendedFlights';
import { destinations as guides } from './data/flights';
import { getRecommendations } from './data/recommendations';

export default function Home({ airports, onSearch, flights, search, interests, bookings }) {
  const destinations = guides.flatMap(guide => {
    const best = flights.filter(f => f.fromCode === 'AMM' && f.toCode === guide.code && f.seats > 0)
      .sort((a, b) => a.price - b.price)[0];
    const airport = airports.find(a => a.code === guide.code);
    return best ? [{ ...guide, city: best.to, country: airport.country, date: best.date, price: best.price }] : [];
  });
  const suggestions = getRecommendations(flights, interests, bookings);
  const personalized = Object.keys(interests).length > 0 || bookings.some(booking => booking.status === 'Confirmed');

  function exploreDestination(destination) {
    onSearch({ from: 'AMM', to: destination.code, date: destination.date, passengers: 1 });
  }

  return (
    <div className="home-page">
      <Hero />
      <SearchForm airports={airports} flights={flights} initialValues={search} onSearch={onSearch} />
      <section id="destinations" className="destinations-section" aria-labelledby="destinations-title">
        <div className="section-heading">
          <h2 id="destinations-title">Find your next destination</h2>
          <a className="text-link" href="#/results">Explore available flights</a>
        </div>
        <div className="destination-grid">
          {!destinations.length && <p>No featured fares from Amman right now. Search other routes above.</p>}
          {destinations.map(destination => (
            <DestinationCard key={destination.code} destination={destination} onExplore={exploreDestination} />
          ))}
        </div>
      </section>
      <RecommendedFlights suggestions={suggestions.slice(0, 2)} personalized={personalized} />
    </div>
  );
}
