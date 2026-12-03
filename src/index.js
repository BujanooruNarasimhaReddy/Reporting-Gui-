import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import { BrowserRouter } from 'react-router-dom';
import withClearCache from './ClearCache'; // correct import

// Wrap App with ClearCache HOC
const ClearCacheApp = withClearCache(App);

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <BrowserRouter>
      <ClearCacheApp />
    </BrowserRouter>
  </React.StrictMode>
);
