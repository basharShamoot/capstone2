import React from 'react';
import Hero from './components/Hero';
import SearchForm from './components/SearchForm';
import DestinationCard from './components/DestinationCard';
import RecommendedFlights from './components/RecommendedFlights';
import { destinations } from './data/flights';
import { getRecommendations } from './data/recommendations';

export default function Home({ onSearch, flights, search, interests, bookings }) {
  const suggestions = getRecommendations(flights, interests, bookings);
  const personalized = Object.keys(interests).length > 0 || bookings.some(booking => booking.status === 'Confirmed');

  function exploreDestination(destination) {
    onSearch({ from: 'AMM', to: destination.code, date: destination.date, passengers: 1 });
  }

  return (
    <div className="home-page">
      <Hero />
      <SearchForm initialValues={search} onSearch={onSearch} />
      <section id="destinations" className="destinations-section" aria-labelledby="destinations-title">
        <div className="section-heading">
          <h2 id="destinations-title">Find your next destination</h2>
          <a className="text-link" href="#/results">Explore available flights</a>
        </div>
        <div className="destination-grid">
          {destinations.map(destination => (
            <DestinationCard key={destination.code} destination={destination} onExplore={exploreDestination} />
          ))}
        </div>
      </section>
      <RecommendedFlights suggestions={suggestions.slice(0, 2)} personalized={personalized} />
    </div>
  );
}
