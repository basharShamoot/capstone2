import React, { useState } from 'react';
import SearchForm from './components/SearchForm';
import FlightCard from './components/FlightCard';
import FlightFilters from './components/FlightFilters';
import { destinations } from './data/flights';
import { dateLabel, fareTotal } from './data/demo';
import './SearchResults.css';

export default function SearchResults({ airports, search, onSearch, flights }) {
  const airportNames = Object.fromEntries(airports.map(a => [a.code, a.city]));
  const matchingFlights = flights.filter(flight =>
    flight.fromCode === search.from && flight.toCode === search.to && flight.date === search.date);
  const priceLimit = Math.max(500, ...matchingFlights.map(flight => Math.ceil(flight.price / 50) * 50));
  const defaultFilters = { maxPrice: priceLimit, airline: '', departure: 'any', availableOnly: true };
  const [filters, setFilters] = useState(defaultFilters);
  const [sortBy, setSortBy] = useState('price');
  const [filtersExpanded, setFiltersExpanded] = useState(false);

  const airlines = [...new Set(matchingFlights.map(flight => flight.airline))].sort();
  const destination = destinations.find(item => item.code === search.to);
  const passengerLabel = search.passengers + ' passenger' + (search.passengers > 1 ? 's' : '');

  function changeFilter(name, value) {
    setFilters(previous => ({ ...previous, [name]: value }));
  }

  // Filtering and sorting derive a list from the current search and selected controls.
  // They never change the original flight data.
  const results = matchingFlights.filter(flight => {
    const hour = Number(flight.departure.split(':')[0]);
    const period = hour < 12 ? 'morning' : hour < 18 ? 'afternoon' : 'evening';
    return flight.price <= filters.maxPrice
      && (!filters.airline || flight.airline === filters.airline)
      && (filters.departure === 'any' || period === filters.departure)
      && (!filters.availableOnly || flight.seats >= search.passengers);
  }).sort((first, second) => {
    if (sortBy === 'time') return first.departure.localeCompare(second.departure);
    if (sortBy === 'price-desc') return second.price - first.price;
    return first.price - second.price;
  });

  const availableFares = results.filter(flight => flight.seats >= search.passengers);
  const lowestFare = availableFares.length ? Math.min(...availableFares.map(flight => flight.price)) : null;
  const activeCount = Number(filters.maxPrice < priceLimit) + Number(Boolean(filters.airline))
    + Number(filters.departure !== 'any') + Number(!filters.availableOnly);

  function resetFilters() {
    setFilters(defaultFilters);
  }

  function adjustSearch() {
    const field = document.querySelector('#search select');
    field?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    field?.focus({ preventScroll: true });
  }

  return (
    <div className="results-page">
      <a className="results-home-link" href="#/home">Home</a>
      <header className="results-banner">
        {destination && <img src={destination.image} alt="" />}
        <div className="results-banner-copy">
          <p className="results-eyebrow">Your next journey</p>
          <h1>{airportNames[search.from]} to {airportNames[search.to]}</h1>
          <p>{dateLabel(search.date)} · {passengerLabel} · One-way · Economy</p>
        </div>
      </header>
      <div className="results-search">
        <SearchForm airports={airports} flights={flights} key={JSON.stringify(search)} onSearch={onSearch} initialValues={search} />
      </div>

      <div className="results-layout">
        <FlightFilters airlines={airlines} priceLimit={priceLimit} filters={filters}
          onChange={changeFilter} onReset={resetFilters} activeCount={activeCount}
          expanded={filtersExpanded} onToggle={() => setFiltersExpanded(!filtersExpanded)} />

        <section className="results-content" aria-labelledby="results-title">
          <div className="results-toolbar">
            <div><h2 id="results-title">Choose your flight</h2>
              <p className="small muted" role="status" aria-live="polite">
                {results.length} of {matchingFlights.length} flights shown · {passengerLabel}
              </p>
            </div>
            <label className="field results-sort">Sort by
              <select value={sortBy} onChange={event => setSortBy(event.target.value)}>
                <option value="price">Lowest price</option>
                <option value="price-desc">Highest price</option>
                <option value="time">Earliest departure</option>
              </select>
            </label>
          </div>

          {lowestFare !== null && <div className="lowest-fare">
            <div><strong>Available fares from JOD {lowestFare}</strong>
              <p className="small muted">Per person · JOD {fareTotal(lowestFare, search.passengers)} for {passengerLabel}</p></div>
            <span className="small muted">{dateLabel(search.date)}</span>
          </div>}

          {activeCount > 0 && <div className="active-filters" aria-label="Active filters">
            {filters.maxPrice < priceLimit && <button className="filter-chip" onClick={() => changeFilter('maxPrice', priceLimit)}
              aria-label="Remove maximum fare filter">Up to JOD {filters.maxPrice}<span aria-hidden="true">×</span></button>}
            {filters.airline && <button className="filter-chip" onClick={() => changeFilter('airline', '')}
              aria-label="Remove airline filter">{filters.airline}<span aria-hidden="true">×</span></button>}
            {filters.departure !== 'any' && <button className="filter-chip" onClick={() => changeFilter('departure', 'any')}
              aria-label="Remove departure filter">{filters.departure === 'morning' ? 'Before noon' : filters.departure === 'afternoon' ? 'Afternoon' : 'Evening'}<span aria-hidden="true">×</span></button>}
            {!filters.availableOnly && <button className="filter-chip" onClick={() => changeFilter('availableOnly', true)}
              aria-label="Hide unavailable flights">Including unavailable flights<span aria-hidden="true">×</span></button>}
            <button className="text-button" onClick={resetFilters}>Clear all</button>
          </div>}

          {results.length ? (
            <div className="flight-list results-flight-list">
              {results.map(flight => <FlightCard key={flight.id} flight={flight} passengers={search.passengers} showTotal />)}
            </div>
          ) : (
            <div className="panel empty-state results-empty">
              <h3>{matchingFlights.length ? 'No flights match these filters' : 'No flights on this route and date'}</h3>
              <p className="muted">{matchingFlights.length
                ? 'Adjust your filters or search again to see more options.'
                : 'Choose another destination or departure date to explore available flights.'}</p>
              <div className="actions">
                {matchingFlights.length > 0 && <button className="button" onClick={resetFilters}>Reset filters</button>}
                <button className="button primary" onClick={adjustSearch}>Adjust search</button>
              </div>
            </div>
          )}
          <p className="small muted results-note">Sample flight inventory · Prices in JOD per person. Group totals use the selected passenger count.</p>
        </section>
      </div>
    </div>
  );
}
