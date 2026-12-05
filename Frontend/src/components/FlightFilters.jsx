import React from 'react';

export default function FlightFilters({
  airlines, priceLimit, filters, onChange, onReset, expanded, onToggle, activeCount,
}) {
  return (
    <aside className="panel results-filters" aria-label="Flight filters">
      <button type="button" className="filter-toggle" aria-expanded={expanded} aria-controls="flight-filters"
        onClick={onToggle}>Filters{activeCount > 0 ? ' (' + activeCount + ')' : ''}<span aria-hidden="true">{expanded ? '−' : '+'}</span></button>
      <div id="flight-filters" className={'filters-content' + (expanded ? ' is-open' : '')}>
        <div className="filters-heading"><h2>Filter flights</h2>
          <button type="button" className="text-button" onClick={onReset}>Reset</button></div>
        <label className="field filter-section">
          Maximum fare per person
          <strong className="filter-price">JOD {filters.maxPrice}</strong>
          <input type="range" min="0" max={priceLimit} step="5" value={filters.maxPrice}
            onChange={event => onChange('maxPrice', Number(event.target.value))}
            aria-valuetext={'JOD ' + filters.maxPrice} />
          <span className="range-labels"><span>JOD 0</span><span>JOD {priceLimit}</span></span>
        </label>
        <label className="field filter-section">Airline
          <select value={filters.airline} onChange={event => onChange('airline', event.target.value)}>
            <option value="">All airlines</option>
            {airlines.map(airline => <option key={airline}>{airline}</option>)}
          </select>
        </label>
        <fieldset className="filter-section departure-options">
          <legend>Departure time</legend>
          {[
            ['any', 'Any time', ''],
            ['morning', 'Before noon', '00:00–11:59'],
            ['afternoon', 'Afternoon', '12:00–17:59'],
            ['evening', 'Evening', '18:00–23:59'],
          ].map(([value, label, hours]) => (
            <label className="filter-choice" key={value}>
              <input type="radio" name="departure-period" value={value} checked={filters.departure === value}
                onChange={() => onChange('departure', value)} />
              <span>{label}{hours && <span className="small muted">{hours}</span>}</span>
            </label>
          ))}
        </fieldset>
        <label className="filter-choice filter-section">
          <input type="checkbox" checked={filters.availableOnly}
            onChange={event => onChange('availableOnly', event.target.checked)} />
          <span>Enough seats for my group</span>
        </label>
        <p className="small muted">Departure times are local. Sample flights are direct and economy class.</p>
      </div>
    </aside>
  );
}
