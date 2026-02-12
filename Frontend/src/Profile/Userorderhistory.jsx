import React, { useState, useEffect } from 'react'
import Loader from '../Loader/Loader'
import { Link } from 'react-router-dom'
import axios from 'axios'

const Userorderhistory = () => {
  const [Orderhistory, setOrderhistory] = useState([])

  const headers = {
    id: localStorage.getItem("id"),
    authorization: `Bearer ${localStorage.getItem("token")}`
  }

  useEffect(() => {
    const fetch = async () => {
      const response = await axios.get(
        "http://localhost:1000/api/v5/bookstore/get-order-history",
        { headers }
      )
      setOrderhistory(response.data.data)
    }
    fetch()
  }, [])

  return (
    <>
      {!Orderhistory && (
        <div className='flex items-center justify-center h-[100%]'>
          <Loader />
        </div>
      )}

      {Orderhistory && Orderhistory.length === 0 && (
        <div className='h-[80vh] p-4 text-zinc-100'>
          <div className='h-[100%] items-center justify-center flex flex-col'>
            <h1 className='text-5xl font-semibold text-zinc-500 mb-8'>
              No order history
            </h1>
            <img
              src='https://cdn4.iconfinder.com/data/icons/e-commerce-735/1024/Order_history-512.png'
              alt=""
              className='h-[20vh] mb-8'
            />
          </div>
        </div>
      )}

      {Orderhistory && Orderhistory.length > 0 && (
        <div className='h-[100%] p-0 md:p-4 text-zinc-100'>
          <h1 className='text-3xl md:text-5xl font-semibold text-zinc-500 mb-8'>
            Your order history
          </h1>

          <div className='mt-4 bg-zinc-800 w-full rounded py-2 px-4 flex gap-2'>
            <div className='w-[3%]'><h1 className='text-center'>Sr.</h1></div>
            <div className='w-[40%] md:w-[22%]'><h1 className='text-center'>Books</h1></div>
            <div className='w-0 md:w-[45%] hidden md:block text-center'><h1 className='text-center'>Description</h1></div>
            <div className='w-[17%] md:w-[9%]'><h1 className='text-center'>Prices</h1></div>
            <div className='w-[30%] md:w-[16%]'><h1 className='text-center'>Status</h1></div>
            <div className='w-none w-[5%] hidden md:block'>
              <h1 className='text-center'>Mode</h1>
            </div>
          </div>

          {Orderhistory.map((items, i) => (
            <div
              key={i}
              className='bg-zinc-800 w-full rounded py-2 px-4 flex gap-4 hover:bg-zinc-900 hover:cursor-pointer'
            >
              <div className='w-[3%]'>
                <h1 className='text-center'>{i + 1}</h1>
              </div>

              <div className='w-[22%]'>
                <Link to={`/view-book-details/${items.book._id}`} className='hover:text-blue-400'>
                  {items.book.title}
                </Link>
              </div>

              <div className='w-[45%] text-center'>
                <h1>{items.book.desc.slice(0, 59)}</h1>
              </div>

              <div className='w-[9%]'>
                <h1>inr {items.book.price}</h1>
              </div>

              <div className='w-[16%] text-center'>
                <h1 className='font-semibold'>
                  {items.status === "Order placed" ? (
                    <span className='text-green-400'>{items.status}</span>
                  ) : items.status === "Order Cancel" ? (
                    <span className='text-red-500'>{items.status}</span>
                  ) : (
                    <span className='text-yellow-500'>{items.status}</span>
                  )}
                </h1>
              </div>

              <div className='w-none md:w-[5%] hidden md:block'>
                <div className='text-sm text-zinc-400'>COD</div>
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  )
}

export default Userorderhistory
