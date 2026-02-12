import React, { useEffect, useState } from 'react'
import Loader from '../Loader/Loader'
import axios from 'axios'
import Bookcard from '../Bookcard/Bookcard'




const Allbooks = () => {

    const[Data,setData] = useState()
    useEffect(()=>{
        const fetch =async()=>{
            const response =  await axios.get("http://localhost:1000/api/v2/bookstore/get-all-books");
            setData(response.data.data);
            
        };fetch()

    },[])

  return (
    <div className='h-auto px-12 py-8 bg-zinc-900'>{""}
    <h4 className='text-yellow-100 text-3xl'>All books</h4>
    
      {!Data && 
            <div className='flex items-center justify-center my-8'> <Loader/></div>}
            <div className='my-8 grid grid-cols-1  sm:grid-cols-4 md:grid-cols-4 gap-8'>
                {Data && Data.map((items,i)=>(
                    <div key={i}>
                        <Bookcard data={items}/>{" "}
                        </div>
                ))}

            </div>
            </div>
    
  )
}

export default Allbooks