/*
 * This is the entry point for client-side rendering
 */
import React from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import App from './App.jsx'
import { AppRoutes } from './routes.jsx'
import '../css/index.css'

// Grab the root element, and instantiate app
const el = document.getElementById('root')
const app = (
  <React.StrictMode>
    <App>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </App>
  </React.StrictMode>
)

/*
 * We attempt to hydrate the pre-rendered page,
 * and fall back to rendering the SPA from scratch
 */
if (el.hasChildNodes()) hydrateRoot(el, app)
else createRoot(el).render(app)
