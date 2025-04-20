import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { Provider } from 'react-redux'
import { store } from "./slices/store.ts";
import "react-multi-carousel/lib/styles.css";
import "react-phone-input-2/lib/style.css";
import ReactGA from "react-ga4";

ReactGA.initialize("G-Y1B5B4KW88");

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker
      .register("/service-worker.js")
      .then((registration) => {
        console.log("Service Worker registered:", registration);
      })
      .catch((error) => {
        console.log("Service Worker error:", error);
      });
  });
}
createRoot(document.getElementById('root')).render(
  <Provider store={store}> 
    <App />
  </Provider>,
)
