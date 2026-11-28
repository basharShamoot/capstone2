import React from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './Home';
import './Home.css';

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <main id="main" className="container">
        <Home />
      </main>
      <Footer />
    </>
  );
}
