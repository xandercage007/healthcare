import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { Provider } from 'react-redux'
import { store } from "./slices/store.ts";
import "react-multi-carousel/lib/styles.css";
createRoot(document.getElementById('root')).render(
  <Provider store={store}> 
    <App />
  </Provider>,
)
