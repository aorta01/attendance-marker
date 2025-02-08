'use client'
import { IoSettings } from "react-icons/io5";
import { IoIosArrowDropup } from "react-icons/io";
import { useState } from "react";
const BottomSlide = ({volunteerCode,setVolunteerCode}) => {
    const [slideOffset,setSlideOffset] = useState(false)
    const setOffset = () => {
        setSlideOffset(!slideOffset)
    }
  return (
    <div className={`fixed h-[200px] bg-gray-300 rounded-xl w-full bottom-[-150px] ${slideOffset?"translate-y-[-100px]":""} border border-black p-2 flex flex-col items-start justify-start transition-all duration-200 ease-in-out`}>
      <div className="flex w-full items-center justify-between">
        <span className="flex items-center gap-3 text-xl font-bold">
            <IoSettings className="text-black"/>
            Configure
        </span>
        <span className={`text-black text-3xl ${!slideOffset?"":"rotate-180"} transition-all duration-200 ease-in-out`} onClick={setOffset}>
            <IoIosArrowDropup/>
        </span>
      </div>
      <input type="text" placeholder="Enter Volunteer Code" value={volunteerCode} onChange={(e)=>{setVolunteerCode(e.target.value)}} className="mt-5 text-2xl bg-transparent outline-none border-b border-black w-full"/>
    </div>
  )
}

export default BottomSlide
