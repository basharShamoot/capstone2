import { Loading, PageError } from './components/Feedback';
// This is where React starts. App is displayed inside index.html's root element.
import React from 'react';
import { createRoot } from 'react-dom/client';
import './Home.css';
import App from './App';
import './admin/admin.css';
import './finish.css';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <PageError><React.Suspense fallback={<Loading />}><App /></React.Suspense></PageError>
  </React.StrictMode>
);
