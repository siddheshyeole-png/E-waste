// frontend/src/main.jsx
// Application Entry Point: Mounts the root React component into the DOM
//
// Viva Tip: This is the first JavaScript file executed in the browser.
// createRoot() (introduced in React 18) locates <div id="root"> inside index.html
// and renders the entire React component hierarchy into it.

import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';
import App from './App.jsx';

// Mount the App component inside <div id="root">
// StrictMode runs additional checks and warnings during development to detect unintended side effects.
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);

