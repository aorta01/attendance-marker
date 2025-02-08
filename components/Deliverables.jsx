'use client'

import { markBandDelivery } from "@/actions/markBandDelivery";
import { markTeeDelivery } from "@/actions/markTeeDelivery";
import { useState } from "react"
import { CgSpinner } from "react-icons/cg";
import { FaCircleCheck } from "react-icons/fa6";
import { IoIosCloseCircle } from "react-icons/io";

const Deliverables = ({deliverables, kfid, volunteerCode}) => {
    const [BandDeliverStatus,setBandDeliverStatus] = useState("");
    const [TeeDeliverStatus,setTeeDeliverStatus] = useState("");

    const deliverBand = async () => {
        setBandDeliverStatus("process")
        const result = await markBandDelivery(kfid,volunteerCode)
        // console.log(result)
        if(result.status){
            setBandDeliverStatus("success")
        }else{
            setBandDeliverStatus("failed")
        }
    }

    const deliverTee = async (id) => {
        setTeeDeliverStatus("process")
        const result = await markTeeDelivery(id,volunteerCode)
        if(result.status){
            setTeeDeliverStatus("success")
        }else{
            setTeeDeliverStatus("failed")
        }
    }

  return (
    <div className='w-full flex flex-col items-start justify-start mt-10'>
        {deliverables&&<span className='text-gray-700 text-2xl font-bold'>items to deliver</span>}
      {deliverables &&
        <div className='flex flex-col items-center justify-start w-full'>
          {deliverables.map((d,key)=>(
            <div key={key} className='w-full mt-5'>
              {
                typeof d ==="string"?
                <div className='w-full flex border border-black p-2 rounded-xl items-center justify-between'>
                  <span className='font-bold'> 
                    {d}
                  </span>
                  {BandDeliverStatus===""&&<button className='px-4 py-2 bg-black text-white rounded-xl outline-none' onClick={deliverBand}>
                    Deliver
                  </button>}
                  {BandDeliverStatus==="success"&&<FaCircleCheck className="text-2xl text-green-800"/>}
                  {BandDeliverStatus==="process"&&<CgSpinner className="text-2xl animate-spin"/>}
                  {BandDeliverStatus==="failed"&&<IoIosCloseCircle className="text-2xl text-red-800"/>}
                </div>:
                <div className='w-full flex border border-black p-2 rounded-xl items-center justify-between'>
                  <div className='flex flex-col font-bold items-start justify-start'>
                    <span>
                      Email : {d.participantEmail}
                    </span>
                    <span>
                      T-Shirt Size : {d.size}
                    </span>
                  </div>
                  {TeeDeliverStatus===""&&<button className='px-4 py-2 bg-black text-white rounded-xl outline-none' onClick={()=>{deliverTee(d.id)}}>
                    Deliver
                  </button>}
                  {TeeDeliverStatus==="success"&&<FaCircleCheck className="text-2xl text-green-800"/>}
                  {TeeDeliverStatus==="process"&&<CgSpinner className="text-2xl animate-spin"/>}
                  {TeeDeliverStatus==="failed"&&<IoIosCloseCircle className="text-2xl text-red-800"/>}
                </div>
              }
            </div>
          ))}
        </div>
      }
    </div>
  )
}

export default Deliverables
