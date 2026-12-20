import React from 'react';
import FlightCard from '../components/FlightCard';
import { getRecommendations } from '../data/recommendations';
import { AccountLayout, EmptyState, PageHeading } from '../components/CustomerLayout';

export default function ForYou({ flights, interests, bookings, user }) {
  const suggestions = getRecommendations(flights, interests, bookings);
  const personalized = Object.keys(interests).length > 0 || bookings.some(booking => booking.status === 'Confirmed');
  const content = <>
    <PageHeading title="For you" description={personalized
      ? 'Flight ideas shaped by the destinations you explore and book.'
      : 'Start with available fares and find a destination that feels like you.'} />
    <div className="recommendation-intro">
      <div><h2>{personalized ? 'A little more you.' : 'A good place to start.'}</h2>
        <p>{personalized ? 'Each card explains the destination interest behind the suggestion.' : 'Search or book a flight to help shape your suggestions.'}</p></div>
      <a className="button" href="#/home">Explore flights</a>
    </div>
    <p className="small muted recommendation-method">Demo suggestions use your searches, flight views and confirmed bookings, with fares used to order equally matched flights.</p>
    <p className="small muted" role="status">{suggestions.length} available flight suggestions</p>
    <div className="for-you-grid">
      {suggestions.map(({ flight, reason }) => <FlightCard key={flight.id} flight={flight} reason={reason} />)}
    </div>
    {!suggestions.length && <EmptyState title="More journeys will be here soon">Check the search page for available flights.</EmptyState>}
  </>;
  return user ? <AccountLayout current="for-you" user={user}>{content}</AccountLayout> : <div className="customer-page">{content}</div>;
}
