'use client'
import { getDeliverables } from '@/actions/getDeliverables';
import BottomSlide from '@/components/BottomSlide';
import Deliverables from '@/components/Deliverables';
import TopBar from '@/components/TopBar';
import { Scanner } from '@yudiel/react-qr-scanner';
import { useState } from 'react';
import toast, { Toaster } from 'react-hot-toast';
import { CgSpinner } from "react-icons/cg";
import { FaArrowRightLong } from "react-icons/fa6";
import { MdPerson4 } from "react-icons/md";

export default function Home() {
  const [deliverables,setDeliverable] = useState();
  const [volunteerCode,setVolunteerCode] = useState("");
  const [kfid,setKfid] = useState(null);
  const [key, setKey] = useState(0);
  const [loading,setLoading] = useState(false);
  const getData = async () => {
    if(volunteerCode===""){
      toast.error("No Volunteer Code Found!");
      return
    }
    setLoading(true);
    const result = await getDeliverables(kfid);
    if(result.status===true){
      setDeliverable(result.deliverables);
    }else{
      toast.error(result.message);
    }
    setLoading(false);
  }
  const scanAction = (result) => {
    setKfid(result[0].rawValue);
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
      {kfid && <span className='text-lg text-black p-4 rounded-xl bg-gray-400 my-5 flex items-center gap-1'><MdPerson4 className='text-2xl'/>KFID : {kfid}</span>}
      {kfid && !loading && <button className='bg-black text-white rounded-xl px-4 py-2 text-xl outline-none w-full flex items-center gap-4 justify-center h-[50px]' onClick={getData}>Get Deliverables <FaArrowRightLong className='text-2xl'/></button>}
      {loading && <span className='w-full bg-black text-white p-3 rounded-xl flex items-center justify-center h-[50px]'><CgSpinner className='animate-spin text-2xl'/></span>}
      <Deliverables deliverables={deliverables} kfid={kfid} volunteerCode={volunteerCode}/>
      {deliverables?.length === 0 && <span className='mt-5 font-bold p-2 bg-gray-300 rounded-xl'>
        ALL ITEMS ALREADY DELIVERED !
      </span>}
      <BottomSlide volunteerCode={volunteerCode} setVolunteerCode={setVolunteerCode}/>
    </main>
  );
}
