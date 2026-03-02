import React from 'react'
import NavBar from '../components/NavBar'
import { Outlet } from 'react-router-dom'

export default function MainLayout() {
  return (
    <div className="flex flex-col min-h-screen">
      <NavBar />

      <Outlet />

    </div>
  )
}
