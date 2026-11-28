import React, { useState } from 'react';
import Hero from './components/Hero';
import SearchForm from './components/SearchForm';
import FlightCard from './components/FlightCard';
import DestinationCard from './components/DestinationCard';
import { flights, destinations } from './data/flights';

export default function Home() {
  const [search, setSearch] = useState(null);
  const [selectedFlight, setSelectedFlight] = useState(null);

  // filter creates a new array containing only flights matching this search.
  const matchingFlights = flights.filter((flight) => {
    if (search === null) return false;
    return flight.fromCode === search.from &&
      flight.toCode === search.to &&
      flight.date === search.date &&
      flight.seats >= search.passengers;
  });

  function handleSearch(searchValues) {
    setSearch(searchValues);
    setSelectedFlight(null);
  }

  function exploreDestination(destination) {
    handleSearch({ from: 'AMM', to: destination.code, date: destination.date, passengers: 1 });
  }

  return (
    <>
      <Hero />
      <SearchForm onSearch={handleSearch} />

      <div id="results" />
      {/* && displays this section only after a search has been submitted. */}
      {search !== null && (
        <section className="section" aria-labelledby="results-title">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Your search</p>
              <h2 id="results-title">{search.from} to {search.to}</h2>
              <p className="small muted">{search.date} · {search.passengers} passenger{search.passengers > 1 ? 's' : ''}</p>
            </div>
            <button className="button" type="button" onClick={() => { setSearch(null); setSelectedFlight(null); }}>
              Clear results
            </button>
          </div>
          <p className="small muted result-count" role="status">{matchingFlights.length} matching flights</p>
          {matchingFlights.length > 0 ? (
            <div className="flight-list">
              {matchingFlights.map((flight) => <FlightCard key={flight.id} flight={flight} onView={setSelectedFlight} />)}
            </div>
          ) : (
            <div className="panel empty-state">
              <h3>No flights match your search</h3>
              <p className="muted">Try another date or destination. All sample flights depart from Amman.</p>
              <a className="button primary" href="#search">Adjust search</a>
            </div>
          )}
        </section>
      )}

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
          {flights.slice(0, 2).map((flight) => <FlightCard key={flight.id} flight={flight} onView={setSelectedFlight} />)}
        </div>
        <p className="small muted section-note">Sign in will be available in a later stage. Personalized suggestions will follow.</p>
      </section>

      <div id="flight-details" />
      {/* A simple conditional panel lets us practise state without a modal library. */}
      {selectedFlight !== null && (
        <section className="section panel detail-preview" aria-labelledby="detail-title">
          <div className="section-heading">
            <div><p className="eyebrow">Selected flight</p><h2 id="detail-title">{selectedFlight.from} to {selectedFlight.to}</h2></div>
            <button className="button" type="button" onClick={() => setSelectedFlight(null)}>Close details</button>
          </div>
          <p role="status">Flight {selectedFlight.id} selected · {selectedFlight.airline}</p>
          <div className="detail-grid">
            <div><p className="small muted">Date</p><strong>{selectedFlight.date}</strong></div>
            <div><p className="small muted">Local times</p><strong>{selectedFlight.departure} – {selectedFlight.arrival}</strong></div>
            <div><p className="small muted">Fare per passenger</p><strong>JOD {selectedFlight.price}</strong></div>
            <div><p className="small muted">Availability</p><strong>{selectedFlight.seats} seats</strong></div>
          </div>
          <p className="small muted">This is the homepage preview. The full flight details and booking pages will be added next.</p>
        </section>
      )}
    </>
  );
}
