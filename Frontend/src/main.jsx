// This is where React starts. App is displayed inside index.html's root element.
import React from 'react';
import { createRoot } from 'react-dom/client';
import './Home.css';
import App from './App';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
