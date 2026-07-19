import React from 'react'
import { Outlet } from 'react-router'
import Navbar from '../Components/Navbar'

export default function UserLayout() {
  return (
    <div>
      <Navbar></Navbar>
       <Outlet/>
    </div>
  )
}
