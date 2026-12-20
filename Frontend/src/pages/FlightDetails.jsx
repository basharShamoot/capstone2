import React, { useState } from 'react';
import { destinations } from '../data/flights';
import { dateLabel } from '../data/demo';
import { Fare } from '../components/Trip';
import Icon from '../components/Icon';
import './FlightDetails.css';

export default function FlightDetails({ flight, passengers, onBook }) {
  const [count, setCount] = useState(passengers);
  const destination = destinations.find(item => item.code === flight.toCode);
  const available = flight.seats > 0;
  const enoughSeats = count <= flight.seats;
  const passengerLabel = count + ' passenger' + (count > 1 ? 's' : '');

  // The page only collects the group size. App owns the booking draft.
  function continueBooking(event) {
    event.preventDefault();
    if (enoughSeats) onBook(flight, count);
  }

  return (
    <div className="flight-details-page">
      <nav className="flight-breadcrumb" aria-label="Breadcrumb">
        <a href="#/home">Home</a><span aria-hidden="true">/</span>
        <a href="#/results">Search results</a><span aria-hidden="true">/</span>
        <span aria-current="page">Flight details</span>
      </nav>

      <header className="flight-detail-hero">
        <div className="flight-detail-intro">
          <p className="detail-eyebrow">Your flight, at a glance</p>
          <h1>{flight.from} to {flight.to}</h1>
          <p>{dateLabel(flight.date)} · One-way · Economy</p>
          <div className="detail-hero-tags">
            <span>{flight.id}</span><span>Direct flight</span>
          </div>
        </div>
        {destination && <img src={destination.image} alt={destination.imageAlt} width="600" height="390" />}
      </header>

      <div className="flight-details-layout">
        <div className="flight-details-content">
          <section className="panel flight-itinerary" aria-labelledby="itinerary-title">
            <div className="detail-section-heading">
              <div><p className="eyebrow">Flight itinerary</p><h2 id="itinerary-title">{flight.airline}</h2></div>
              <span className={'badge ' + (available ? 'available' : 'sold-out')}>
                {available ? 'Available' : 'Sold out'}
              </span>
            </div>
            <div className="detail-airline-row">
              <span className="airline-mark" aria-hidden="true">{flight.airlineInitials}</span>
              <span className="small muted">Flight {flight.id} · {dateLabel(flight.date)}</span>
            </div>

            <div className="journey-route">
              <div className="journey-airport">
                <span className="small muted">Departure</span>
                <strong className="journey-time">{flight.departure}</strong>
                <p><strong>{flight.fromCode}</strong> · {flight.from}</p>
              </div>
              <div className="journey-connection">
                <span>{flight.duration}</span>
                <div className="journey-track"><Icon name="plane" /></div>
                <span>Direct</span>
              </div>
              <div className="journey-airport journey-arrival">
                <span className="small muted">Arrival</span>
                <strong className="journey-time">{flight.arrival}{flight.arrivalDate && flight.arrivalDate !== flight.date && <small> · {dateLabel(flight.arrivalDate)}</small>}</strong>
                <p><strong>{flight.toCode}</strong> · {flight.to}</p>
              </div>
            </div>
            <p className="small muted local-time-note"><Icon name="calendar" />Demo times use your device time zone.</p>

            <dl className="flight-facts">
              <div><dt>Cabin</dt><dd>Economy</dd></div>
              <div><dt>Journey</dt><dd>One-way</dd></div>
              <div><dt>Duration</dt><dd>{flight.duration}</dd></div>
              <div><dt>Available seats</dt><dd>{flight.seats}</dd></div>
            </dl>
          </section>

          <section className="panel booking-next" aria-labelledby="booking-next-title">
            <h2 id="booking-next-title">Before you continue</h2>
            <p className="muted">Choose your passenger count and check the total fare. Next, sign in if needed and add each passenger’s details.</p>
            <div className="detail-demo-note">
              <strong>Demo reservation</strong>
              <p className="small muted">Use sample passenger details to explore the booking flow.</p>
            </div>
          </section>
        </div>

        <form className="flight-booking-form" onSubmit={continueBooking} aria-label="Choose passengers and continue">
          <Fare flight={flight} count={count} heading="Fare summary">
            <label className="field" htmlFor="flight-passengers">Passengers
              <select id="flight-passengers" value={count}
                aria-describedby="passenger-availability"
                onChange={event => setCount(Number(event.target.value))}>
                {[1, 2, 3, 4].map(number => <option value={number} key={number}>
                  {number} passenger{number > 1 ? 's' : ''}
                </option>)}
              </select>
            </label>
            <div id="passenger-availability" className={'passenger-availability ' + (!enoughSeats ? 'unavailable' : '')}
              role="status">
              {!available ? 'This flight is sold out. Choose another flight.'
                : enoughSeats ? 'Seats available for ' + passengerLabel + '.'
                : 'Only ' + flight.seats + ' seat' + (flight.seats > 1 ? 's' : '') + ' available. Choose a smaller group or another flight.'}
            </div>
            <button className="button primary" disabled={!enoughSeats}>Continue to passengers</button>
            <a className="button" href="#/results">Choose another flight</a>
            <p className="small muted">All fares are shown in Jordanian dinars (JOD).</p>
          </Fare>
        </form>
      </div>
    </div>
  );
}
