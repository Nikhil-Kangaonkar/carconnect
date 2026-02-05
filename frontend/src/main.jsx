import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { CarProvider } from './context/CarContext.jsx'
import { BookingProvider } from './context/BookingContext.jsx'
import { UserCarProvider } from './context/UserCarContext.jsx'

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <CarProvider>
      <BookingProvider>
        <UserCarProvider>
          <App />
        </UserCarProvider>
      </BookingProvider>
    </CarProvider>
  </BrowserRouter>
)
