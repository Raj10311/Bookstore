import React, { useEffect, useState } from 'react'
import Loader from '../Loader/Loader'
import { AiFillDelete } from "react-icons/ai";
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';


const Cart = () => {
  const navigate = useNavigate()
  //const {bookid} =useParams()
  const [cart, setCart] = useState([])
  const [total, setTotal] = useState(0)
  const headers = {
    id: localStorage.getItem("id"),
    authorization: `Bearer ${localStorage.getItem("token")}`,

  }
  useEffect(() => {
    const fetch = async () => {
      const respond = await axios.get("http://localhost:1000/api/v4/bookstore/get-user-cart", { headers })
      setCart(respond.data.data)
    }
    fetch()

  }, [cart])
  const deleteItems = async (bookid) => {
    const response = await axios.put(`http://localhost:1000/api/v4/bookstore/remove-book-from-cart/${bookid}`, {}, { headers })
    alert(response.data.message)
  }
  useEffect(() => {
    if (cart && cart.length > 0) {
      let total = 0
      cart.map((items) => {
        return total += items.price
      })
      setTotal(total);
      total = 0
    }
  }, [cart])
  const Placeorder = async ()=>{
    try{
      const response = await axios.post("http://localhost:1000/api/v5/bookstore/place-order",{order:cart},{headers})
      alert(response.data.message)
      navigate("/profile/orderhistory")


    }
    catch(error){
      console.log(error)


    }
  }


  return (
    <div className='bg-zinc-900 px-12 h-[100vh]'>

      {!cart && <div className='w-full h-[100%] flex items-center justify-center'><Loader /></div>}
      {cart && cart.length === 0 && (<div className='h-screen'>
        <div className='h-[100%] flex items-center justify-center flex-col'>
          <h1 className='text-5xl lg:text-6xl font-semibold text-zinc-400'>Empty Cart</h1>
          <img src='https://cdn-icons-png.flaticon.com/512/10423/10423290.png'
            alt='empty cart'
            className='lg:h-[50vh]'>
          </img>
        </div>
      </div>)}
      {cart && cart.length > 0 && (<>
        <h1 className='text-semibold text-zinc-500 text-4xl font-semibold mb-8' >
          Your cart
        </h1>


        {cart.map((items, i) =>
        (
          <div className='w-full my-4 rounded flex flex-col md:flex-row p-4 bg-zinc-800 justify-between items-center' key={i}>
            <img
              src={items.url}
              className='h-[20vh] md:h-[10vh] object-cover' />
            <div className='w-full md:w-auto'>
              <h1 className='text-2xl text-zinc-100 font-semibold text-start mt-2 md:mt-0'>
                {items.title}

              </h1>
              <p className='text-normal text-zinc-300 mt-2 hidden lg:block'>{items.desc.slice(0, 100)}...</p>
              <p className='text-normal text-zinc-300 mt-2 hidden md:block lg:hidden'>{items.desc.slice(0, 65)}...</p>
              <p className='text-normal text-zinc-300 mt-2 block md:hidden'>{items.desc.slice(0, 100)}...</p>
            </div>
            <div className='flex mt-4 w-full md:w-auto items-center justify-center'>
              <h2 className='text-zinc-300  text-3xl font-semibold flex '>
                inr {items.price}

              </h2>
              <button className='bg-red-100 text-red-600 border-red-400 rounded p-2 ms-12'
                onClick={() => deleteItems(items._id)}
              >
                <AiFillDelete />
              </button>
            </div>
          </div>
        )
        )}
      </>
      )}
      {cart && cart.length > 0 && (
        <div className='mt-4 w-full flex items-center justify-end'>
          <div className='p-4 bg-zinc-700 rounded'>
            <h1 className='text-3xl text-zinc-200 font-semibold'>
              Total amount
            </h1>

            <div className='mt-3 flex items-center justify-between text-xl text-zinc-200'>
              <h2>{cart.length} book</h2>
              <h2>{total}</h2>
            </div>

            <div className='w-[100%] mt-3'>
              <button
                className='bg-zinc-100 rounded px-4 py-2 flex justify-center w-full font-semibold lg:bg-zinc-200'
                onClick={Placeorder}

              >
                place your order
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  )
}




export default Cart