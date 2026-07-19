import React from 'react'
import { Outlet } from 'react-router'
import Navbar from '../Components/Navbar'
import Sidebar from '../Components/Sidebar'

export default function AdminLayout() {
  return (
    <div>
      <Navbar/>
      <div className='d-flex'>
        <Sidebar/>
        <div className='flex-grow-1 p-4'>

           <Outlet/>
        </div>
      </div>
    </div>
  )
}
