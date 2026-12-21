import React from 'react';
import ReactDOM from 'react-dom/client';
import { initializeAmplify } from '@/config/awsConfig';
import App from '@/app/App';
import '@/styles/index.css';

initializeAmplify();

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
