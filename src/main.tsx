import React from 'react'
import ReactDOM from 'react-dom/client'
import { createBrowserRouter, RouterProvider, Navigate } from 'react-router-dom'
import App from './App'
import Auth from './components/Auth'
import CarDetails from './Pages/CarDetails'
import Home from './Pages/Home'
import './index.css'

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: 'cars/:id',
        element: <CarDetails />,
      },
      {
        path: 'auth',
        element: <Auth />, // Elimina el onLogin de aquí
      },
      {
        path: '*',
        element: <Navigate to="/" />,
      },
    ],
  },
])

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
)