import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './assets/css/guestStyles.css'; // നിങ്ങളുടെ പ്രധാന CSS ഫയൽ ഇവിടെ import ചെയ്യുക

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);