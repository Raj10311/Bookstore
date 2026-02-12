import React from 'react'
import { RxCross1 } from "react-icons/rx";


const Seeuserdata = ({userDiv,setUserDiv,userDivData}) => {
  return (
    <>
    <div className={`${userDiv} top-0 left-0 h-screen w-full bg-zinc-800 opacity-80` }></div>{" "}
    <div className={`${userDiv} top-0 left-0 h-screen w-full flex items-center justify-center` }>
        <div className='bg-white rounded p-4 w-[80%] md:w-[50%] lg:w-[40%] text-zinc-800'>
            <div className='flext items-center justify-between'>
                <h1 className='text-2xl font-semibold'>User information</h1>
                <button onClick={()=>setUserDiv("hidden")}>
                    <RxCross1/>
                </button>
            </div>
            <div className='mt-2'>
                <label htmlFor=''>
                    Username:{" "}
                    <span className='font-semibold'>{userDivData.username}</span>
                </label>
            </div>
            <div className='mt-2'>
                <label htmlFor=''>
                    Email:{" "}
                    <span className='font-semibold'>{userDivData.email}</span>
                </label>
            </div>
            <div className='mt-2'>
                <label htmlFor=''>
                    address:{" "}
                    <span className='font-semibold'>{userDivData.address}</span>
                </label>
            </div>

        </div>
    </div>
    </>


  )
}

export default Seeuserdata