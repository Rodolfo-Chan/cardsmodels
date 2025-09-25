import React from 'react'
import { Navigate, useOutletContext } from 'react-router-dom'

interface ProtectedRouteProps {
  children: React.ReactNode // Cambiado de JSX.Element a React.ReactNode
}

interface AppContext {
  isAuthenticated: boolean
}

export default function ProtectedRoute({ children }: ProtectedRouteProps) {
  const { isAuthenticated } = useOutletContext<AppContext>()

  if (!isAuthenticated) {
    return <Navigate to="/auth" replace />
  }

  return <>{children}</>
}