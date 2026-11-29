import React, { useState } from 'react';
import SearchForm from './components/SearchForm';
import FlightCard from './components/FlightCard';
import './SearchResults.css';

export default function SearchResults({ search, onSearch, flights }) {
  const [maxPrice, setMaxPrice] = useState(500);
  const [availableOnly, setAvailableOnly] = useState(true);
  const [sortBy, setSortBy] = useState('price');

  const airportNames = {
    AMM: 'Amman',
    IST: 'Istanbul',
    CAI: 'Cairo',
    DXB: 'Dubai',
  };

  const displayDate = new Date(search.date + 'T12:00:00').toLocaleDateString('en-GB', {
    day: 'numeric', month: 'short', year: 'numeric',
  });

  // filter() makes a new list. The original sample flights stay unchanged.
  const results = flights.filter((flight) => {
    const sameRoute = flight.fromCode === search.from && flight.toCode === search.to;
    const sameDate = flight.date === search.date;
    const withinBudget = flight.price <= maxPrice;
    const enoughSeats = !availableOnly || flight.seats >= search.passengers;
    return sameRoute && sameDate && withinBudget && enoughSeats;
  });

  // Sort this filtered list by fare or by departure time.
  results.sort((first, second) => {
    if (sortBy === 'time') return first.departure.localeCompare(second.departure);
    return first.price - second.price;
  });

  function resetFilters() {
    setMaxPrice(500);
    setAvailableOnly(true);
    setSortBy('price');
  }

  return (
    <div id="results" className="results-page">
      <div className="results-page-heading">
        <div>
          <p className="eyebrow">Explore your options</p>
          <h1>Find your next flight</h1>
          <p className="muted">Compare available flights and choose what works for you.</p>
        </div>
        <a className="button" href="#/home">Back to home</a>
      </div>

      <div className="results-search">
        <SearchForm onSearch={onSearch} initialValues={search} />
      </div>

      <div className="results-layout">
        <aside className="panel results-filters" aria-label="Flight filters">
          <h2>Filter results</h2>
          <label className="field">
            Price per person
            <span className="filter-value">Up to JOD {maxPrice}</span>
            <input
              type="range" min="100" max="500" step="5"
              value={maxPrice}
              onChange={(event) => { setMaxPrice(Number(event.target.value)); }}
              aria-label="Maximum price per person" aria-valuetext={`JOD ${maxPrice}`}
            />
          </label>
          <label className="availability-check">
            <input
              type="checkbox" checked={availableOnly}
              onChange={(event) => { setAvailableOnly(event.target.checked); }}
            />
            Enough seats for my group
          </label>
          <p className="small muted">All sample flights are direct and economy class.</p>
          <button className="button" type="button" onClick={resetFilters}>Reset filters</button>
        </aside>

        <section className="results-content" aria-labelledby="route-title">
          <div className="results-toolbar">
            <div>
              <h2 id="route-title">{airportNames[search.from]} to {airportNames[search.to]}</h2>
              <p className="small muted">
                {displayDate} · {search.passengers} passenger{search.passengers > 1 ? 's' : ''} · Economy
              </p>
            </div>
            <label className="field results-sort">
              Sort by
              <select value={sortBy} onChange={(event) => setSortBy(event.target.value)}>
                <option value="price">Lowest price</option>
                <option value="time">Departure time</option>
              </select>
            </label>
          </div>

          <p className="small muted" role="status">
            {results.length} flight{results.length !== 1 ? 's' : ''} found
          </p>

          {results.length > 0 ? (
            <div className="flight-list">
              {results.map((flight) => (
                <FlightCard key={flight.id} flight={flight} passengers={search.passengers} />
              ))}
            </div>
          ) : (
            <div className="panel empty-state">
              <h3>No flights match your search</h3>
              <p className="muted">Try another date, destination, or higher price limit.</p>
              <button className="button primary" onClick={() => document.querySelector("#search select").focus()}>Adjust search</button>
              <button className="button" type="button" onClick={resetFilters}>Reset filters</button>
            </div>
          )}

          <p className="small muted">
            Fares are shown per passenger in JOD. These are sample flights, not live airline inventory.
          </p>

        </section>
      </div>
    </div>
  );
}
