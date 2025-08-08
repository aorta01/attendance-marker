'use client'
import { markAttendance } from '@/actions/markAttendance';
import TopBar from '@/components/TopBar';
import { Scanner } from '@yudiel/react-qr-scanner';
import { useState } from 'react';
import toast, { Toaster } from 'react-hot-toast';
import { CgSpinner } from "react-icons/cg";
import { FaArrowRightLong } from "react-icons/fa6";

export default function Home() {
  const [data,setData] = useState(null);
  const [loading,setLoading] = useState(false);
  const [key,setKey] = useState(0);
  const getData = async () => {
    setLoading(true);
    const result = await markAttendance(data);
    if(result.status === 200){
      toast.success("Marked Attendance");
      setData(null);
    }else{
      toast.error("Cannot Mark Attendance !");
    }
    setLoading(false);
  }
  const scanAction = (result) => {
    setData(result[0].rawValue);
    setTimeout(() => setKey((prev) => prev + 1), 1000);
  }
  return (
    <main className='flex items-center justify-start flex-col h-screen px-2 bg-white text-black'>
      <Toaster position='bottom-center'/>
      <TopBar/>
      {/* scanner and data */}
      <div className='flex items-center justify-center h-[300px] w-[300px] mt-20'>
        <Scanner onScan={(result) => scanAction(result)} key={key}/>
      </div>

      {data && 
      <div className='w-[80%] flex flex-col items-start justify-start rounded-xl bg-slate-300 p-5 my-10'>
        <span>Name - <span className='font-bold'>{JSON.parse(data).name}</span></span>
        <span>Department - <span className='font-bold'>{JSON.parse(data).dept}</span></span>
        <span>Emp ID - <span className='font-bold'>{JSON.parse(data).id}</span></span>
        <span>Position - <span className='font-bold'>{JSON.parse(data).position}</span></span>
      </div>
      }

      {data && !loading && <button className='bg-black text-white rounded-xl px-4 py-2 text-xl outline-none w-[80%] flex items-center gap-4 justify-center h-[50px]' onClick={getData}>Mark Attendance <FaArrowRightLong className='text-2xl'/></button>}
      
      {loading && <span className='w-[80%] bg-black text-white p-3 rounded-xl flex items-center justify-center h-[50px]'><CgSpinner className='animate-spin text-2xl'/></span>}
    </main>
  );
}
