import React, { useEffect, useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import { Notice } from './components/Trip';
import { upcoming } from './data/schedule';
import { Toast } from './components/Feedback';
import { availableFlights, loadDemo, newDraft, saveDemo } from './data/demo';
import Home from './Home';
const SearchResults = React.lazy(() => import('./SearchResults'));
import FlightDetails from './pages/FlightDetails';
import PassengerDetails from './pages/PassengerDetails';
import ReviewBooking from './pages/ReviewBooking';
import Confirmation from './pages/Confirmation';
import MyBookings from './pages/MyBookings';
import BookingDetails from './pages/BookingDetails';
import ForYou from './pages/ForYou';
import Access from './pages/Access';
import Account from './pages/Account';
import { ForgotPassword, ResetPassword } from './pages/PasswordHelp';
const Admin = React.lazy(() => import('./admin/Admin'));
import { AdminSignIn } from './admin/AdminPages';
import './customer.css';

function go(path) {
  window.location.hash = '/' + path;
}

export default function App() {
  const [data, setData] = useState(loadDemo);
  const [hash, setHash] = useState(window.location.hash);
  const [storageError, setStorageError] = useState(false);
  const [message, notify] = useState('');
  const [adminDemo, setAdminDemo] = useState(false);
  const lastView = React.useRef('');

  // Hash links work on static hosting and support the browser's Back button.
  useEffect(() => {
    function changePage() {
      setHash(window.location.hash);
      window.scrollTo(0, 0);
    }
    window.addEventListener('hashchange', changePage);
    return () => window.removeEventListener('hashchange', changePage);
  }, []);
  useEffect(() => {
    try { saveDemo(data); } catch { setStorageError(true); }
  }, [data]);

  const [path, query] = hash.slice(1).split('?');
  const [page = 'home', id] = (path || '/home').split('/').filter(Boolean);
  const params = new URLSearchParams(query);
  const user = data.accounts.find(a => a.id === data.userId);
  const myBookings = user ? data.bookings.filter(b => b.owner === user.id) : [];
  const inventory = availableFlights(data.flights, data.bookings, data.airports);
  const flights = inventory.filter(f => f.active && upcoming(f));
  const draft = data.draft;
  const draftFlight = flights.find(f => f.id === draft?.flightId);
  const interestKey = user ? user.id : 'guest';
  const interests = data.interests[interestKey] || {};

  useEffect(() => {
    if (page !== 'flight') { lastView.current = ''; return; }
    const flight = flights.find(f => f.id === id);
    if (!flight || lastView.current === id) return;
    lastView.current = id;
    track('view', flight.toCode, { flightId: id });
  }, [hash]);

  function track(type, to, details) {
    const event = { type, to, ...details, owner: interestKey, time: new Date().toISOString() };
    setData(prev => {
      const counts = prev.interests[interestKey] || {};
      return { ...prev, events: [event, ...prev.events].slice(0, 500),
        interests: { ...prev.interests, [interestKey]: { ...counts, [to]: (counts[to] || 0) + 1 } } };
    });
  }

  function changeBooking(bookingId, status) {
    const item = data.bookings.find(b => b.id === bookingId);
    const flight = inventory.find(f => f.id === item?.flightId);
    if (!item || !flight || !upcoming(flight) || item.status === 'Cancelled' ||
        (status === 'Confirmed' && (!adminDemo || item.status !== 'Pending'))) {
      notify('This booking can no longer be changed.');
      return;
    }
    update({ bookings: data.bookings.map(b => b.id === bookingId ? { ...b, status } : b) });
    notify('Booking ' + bookingId + ' ' + status.toLowerCase() + '.');
  }

  const toast = <Toast message={message} clear={notify} />;
  if (page === 'admin') return adminDemo ? <>
    <Admin data={{ ...data, flights: inventory }} update={update} storageError={storageError}
      notify={notify} onStatus={changeBooking} onSignOut={() => setAdminDemo(false)} />
    {toast}
  </> : <AdminSignIn onEnter={() => setAdminDemo(true)} />;

  function update(changes) {
    setData(previous => ({ ...previous, ...changes }));
  }

  function search(values) {
    track('search', values.to, values);
    update({ search: values });
    go('results');
  }

  function book(flight, count) {
    if (count > flight.seats) return;
    if (!upcoming(flight)) return notify('This flight has departed. Choose another flight.');
    const same = draft && draft.flightId === flight.id && draft.owner === (user?.id || null)
      && draft.people.length === count && draft.price === flight.price;
    if (!same) update({ draft: newDraft(flight, count, user?.id || null) });
    go(user ? 'passengers' : 'login?next=passengers');
  }

  function signIn(account, next) {
    const exists = data.accounts.some(a => a.id === account.id);
    const guestCounts = data.interests.guest || {};
    const counts = { ...data.interests[account.id] };
    for (const code of Object.keys(guestCounts)) counts[code] = (counts[code] || 0) + guestCounts[code];
    update({
      accounts: exists ? data.accounts : [...data.accounts, account], userId: account.id,
      draft: draft && (!draft.owner || draft.owner === account.id) ? { ...draft, owner: account.id } : null,
      interests: { ...data.interests, guest: {}, [account.id]: counts },
    });
    go(next);
  }

  function confirmBooking() {
    if (!draftFlight || !upcoming(draftFlight)) return notify('Departure has passed. Choose a different flight.');
    if (!draft?.reviewed || draft.owner !== user.id || draft.people.length > draftFlight.seats) return;
    // A draft keeps one reference, even if Confirm is clicked twice.
    const booking = { ...draft, status: 'Pending', createdAt: new Date().toISOString() };
    setData(previous => {
      if (previous.bookings.some(b => b.id === booking.id)) return previous;
      return { ...previous, bookings: [booking, ...previous.bookings], draft: null };
    });
    notify('Request received. Seats are held until review.');
    go('confirmation/' + booking.id);
  }

  function screen() {
    if (page === 'home') return <Home airports={data.airports} onSearch={search} flights={flights} search={data.search} interests={interests} bookings={myBookings} />;
    if (page === 'results') return <SearchResults airports={data.airports} key={JSON.stringify(data.search)} search={data.search} flights={flights} onSearch={search} />;
    if (page === 'for-you') return <ForYou flights={flights} interests={interests} bookings={myBookings} user={user} />;
    if (page === 'flight') {
      const flight = flights.find(f => f.id === id);
      const count = Number(params.get('passengers'));
      if (flight) return <FlightDetails flight={flight} passengers={[1, 2, 3, 4].includes(count) ? count : 1} onBook={book} />;
    }

    // Only known internal destinations may follow sign-in.
    const nextPath = params.get('next') || 'account';
    const next = /^(account|passengers|review|bookings|(booking|confirmation)\/SF-[A-F0-9]{8})$/.test(nextPath) ? nextPath : 'account';
    if (page === 'forgot-password') return <ForgotPassword accounts={data.accounts} onRequest={reset => update({ reset })} next={next} />;
    if (page === 'reset-password') return <ResetPassword reset={data.reset} token={params.get('token')} next={next}
      onReset={(reset, credentials) => {
        if (!data.reset || data.reset.token !== reset.token || data.reset.owner !== reset.owner || reset.expires <= Date.now()) throw new Error('Invalid reset link');
        update({ accounts: data.accounts.map(a => a.id === reset.owner ? { ...a, ...credentials } : a), reset: null, userId: null });
        go('login?updated=1&next=' + encodeURIComponent(next));
      }} />;
    if (page === 'login' || page === 'register') {
      if (user) return <Notice title={'Signed in as ' + user.name} href="#/account" action="My account">Manage your profile and bookings.</Notice>;
      return <Access register={page === 'register'} accounts={data.accounts} next={next}
        passwordUpdated={params.get('updated') === '1'} onAccess={account => signIn(account, next)} />;
    }
    if (['account', 'passengers', 'review', 'bookings', 'booking', 'confirmation'].includes(page) && !user) {
      return <Notice title="Sign in to continue" href={'#/login?next=' + encodeURIComponent(path.slice(1))} action="Sign in">
        Use your demo account to view this page.</Notice>;
    }
    if (page === 'account') return <Account user={user} accounts={data.accounts}
      onSave={account => update({ accounts: data.accounts.map(a => a.id === user.id ? account : a) })} />;
    if (page === 'bookings') return <MyBookings flights={inventory} bookings={myBookings} user={user} />;
    if (page === 'booking' || page === 'confirmation') {
      const booking = myBookings.find(b => b.id === id);
      if (!booking) return <Notice title="Booking unavailable" href="#/bookings" action="My bookings">Choose a reservation from your account.</Notice>;
      const flight = inventory.find(f => f.id === booking.flightId);
      if (page === 'confirmation') return <Confirmation booking={booking} flight={flight} />;
      return <BookingDetails booking={booking} flight={flight} onCancel={() => changeBooking(id, 'Cancelled')} />;
    }
    if (page === 'passengers' || page === 'review') {
      if (!draftFlight || draft.owner !== user.id || draft.people.length > draftFlight.seats) {
        return <Notice title="Choose a flight first" href="#/results" action="See flights">Select an available flight for your group to start a booking.</Notice>;
      }
      if (draft.price !== draftFlight.price) return <Notice title="Fare changed" href={'#/flight/' + draftFlight.id + '?passengers=' + draft.people.length} action="Review new fare">The new fare is JOD {draftFlight.price} per person. Review it before continuing.</Notice>;
      if (page === 'passengers') return <PassengerDetails draft={draft} flight={draftFlight} user={user} onDraftChange={details => update({ draft: details })}
        onReview={details => { update({ draft: details }); go('review'); }} />;
      if (!draft.reviewed) return <Notice title="Add your passengers" href="#/passengers" action="Enter details">Complete the passenger form to review your booking.</Notice>;
      return <ReviewBooking draft={draft} flight={draftFlight} onConfirm={confirmBooking} />;
    }
    return <Notice title="Page unavailable">Return to flight search to continue.</Notice>;
  }

  return <>
    <a className="skip-link" href="#main" onClick={e => { e.preventDefault(); document.getElementById('main').focus(); }}>Skip to content</a>
    <Header page={page} user={user} onSignOut={() => { update({ userId: null, draft: null, reset: null }); go('home'); }} />
    {storageError && <p className="info" role="status">Browser storage is unavailable. This demo will reset on reload.</p>}
    <main id="main" tabIndex="-1" className="container" key={hash}>{screen()}</main>
    {toast}<Footer />
  </>;
}
