'use client'
import React from 'react'
import { IoQrCodeOutline } from "react-icons/io5";

const TopBar = () => {
  return (
    <div className='fixed w-screen bg-black text-white px-6 py-2'>
      <span className='text-2xl font-bold flex items-center gap-3'>
        <IoQrCodeOutline className='text-2xl text-white'/>
        Aorta Attendence Marker
      </span>
    </div>
  )
}

export default TopBar
