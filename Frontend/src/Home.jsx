import React from 'react';
import Hero from './components/Hero';
import SearchForm from './components/SearchForm';
import FlightCard from './components/FlightCard';
import DestinationCard from './components/DestinationCard';
import { destinations } from './data/flights';

export default function Home({ onSearch, flights }) {
  function exploreDestination(destination) {
    onSearch({ from: 'AMM', to: destination.code, date: destination.date, passengers: 1 });
  }

  return (
    <>
      <Hero />
      <SearchForm onSearch={onSearch} />

      <section className="section" aria-labelledby="destinations-title">
        <div className="section-heading">
          <div><p className="eyebrow">Discover</p><h2 id="destinations-title">A little inspiration for your next trip</h2></div>
        </div>
        <div className="destination-grid">
          {destinations.map((destination) => (
            <DestinationCard key={destination.code} destination={destination} onExplore={exploreDestination} />
          ))}
        </div>
      </section>

      <section id="popular" className="section" aria-labelledby="popular-title">
        <div className="section-heading">
          <div><p className="eyebrow">A place to start</p><h2 id="popular-title">Popular flights from Amman</h2></div>
        </div>
        <div className="popular-grid">
          {flights.slice(0, 2).map((flight) => <FlightCard key={flight.id} flight={flight} />)}
        </div>
        <a className="section-link" href="#/for-you">See flights for you →</a>
      </section>
    </>
  );
}
