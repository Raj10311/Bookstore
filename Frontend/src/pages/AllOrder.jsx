import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import Loader from '../Loader/Loader';
import { FaCheck, FaUserLarge } from "react-icons/fa6";
import { IoOpenOutline } from "react-icons/io5";
import Seeuserdata from './Seeuserdata';

const AllOrder = () => {
  const [AllOrder, setAllOrder] = useState([]);
  const [Options, setOptions] = useState(-1);
  const [Values,setValues] = useState({status:""});
  const [userDiv,setUserDiv] = useState("hidden")
  const [userDivData,setUserDivData] = useState()
  

  const change =(e)=>{
    
    const {value} = e.target
    
    setValues({
      status:value
    })
    

  }
  
  

  const headers = {
    id: localStorage.getItem("id"),
    authorization: `Bearer ${localStorage.getItem("token")}`
  };

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const response = await axios.get('http://localhost:1000/api/v5/bookstore/get-all-orders', { headers });
        setAllOrder(response.data.data || []); 
      } catch (error) {
        console.error("Error fetching orders:", error);
        
      }
    };
    fetchOrders();
  }, []);

  const setOptionsButton = (i) => {
    setOptions(i);
    
    
  };
const submitChanges = async(i)=>{
    const id = AllOrder[i]._id

    const respond = await axios.put(`http://localhost:1000/api/v5/bookstore/update-orders/${id}`,Values ,{headers})
    alert(respond.data.message)
    

  }
  AllOrder && AllOrder.slice(AllOrder.length-1,1);

  return (
    <>
      
      {AllOrder.length === 0 ? (
        <div className='h-[100%] flex items-center justify-center'>
          <Loader />
        </div>
      ) : (
        <div className='h-[100%] p-0 md:p-4 text-zinc-100'>
          <h1 className='text-3xl md:text-5xl font-semibold text-zinc-400 mb-8'>All orders</h1>

          
          <div className='mt-4 bg-zinc-800 w-full rounded py-2 px-4 flex gap-2'>
            <div className='w-[3%] text-center'>Sr.</div>
            <div className='w-[40%] md:w-[22%] text-center'>Books</div>
            <div className='w-0 md:w-[45%] hidden md:block text-center'>Description</div>
            <div className='w-[17%] md:w-[9%] text-center'>Prices</div>
            <div className='w-[30%] md:w-[16%] text-center'>Status</div>
            <div className='w-[10%] md:w-[5%] text-center'><FaUserLarge /></div>
          </div>

          
          {AllOrder.map((items, i) => {
            
            const book = items?.book;
            if (!book) return null;

            return (
              <div
                key={items._id || i}
                className='bg-zinc-800 w-full rounded py-2 px-4 flex gap-4 hover:bg-zinc-900 hover:cursor-pointer'
              >
                <div className='w-[3%] text-center'>{i + 1}</div>

                <div className='w-[40%] md:w-[22%]'>
                  {book._id ? (
                    <Link to={`/view-book-details/${book._id}`} className='hover:text-blue-400'>
                      {book.title || "No Title"}
                    </Link>
                  ) : "No Book"}
                </div>

                <div className='w-0 md:w-[45%] hidden md:block'>
                  <h1>{book.desc?.slice(0, 59) || "No Description"}</h1>
                </div>

                <div className='w-[17%] md:w-[9%] text-center'>
                  INR {book.price || "-"}
                </div>

                <div className='w-[30%] md:w-[16%] text-center'>
                  <h1 className='font-semibold'>
                    <button
                      className='hover:scale-105 transition-all duration-300'
                      onClick={() => setOptionsButton(i)}
                    >
                      {items.status === "Order placed" ? (
                        <span className='text-green-400'>{items.status}</span>
                      ) : items.status === "Order Cancel" ? (
                        <span className='text-red-500'>{items.status}</span>
                      ) : (
                        <span className='text-yellow-500'>{items.status}</span>
                      )}
                    </button>

                    
                      <div className={`${Options===i?"flex":"hidden"}`}>
                        <select name='status'  id='' className='bg-gray-800'  value={Values.status} onChange={change} >
                          {["Order placed", "Out of delivery", "Delivered", "Canceled"].map((items, i) => (
                            <option value={items} key={i}>{items}</option>
                          ))}
                        </select>
                        <button className='text-green-500 hover:text-pink-600 mx-2'
                         onClick={()=>{setOptions(-1);
                           submitChanges(i)}}>
                          <FaCheck />
                        </button>
                      </div>
                    
                  </h1>
                </div>

                <div className='w-[10%] md:w-[5%]'>
                  <button className='text-xl hover:bg-orange-500'
                    onClick={() => {
                      
                      setUserDiv("fixed");
                      setUserDivData(items.user);
                    }}
                  >
                    <IoOpenOutline />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
      {userDivData && (
        <Seeuserdata userDivData={userDivData}
        userDiv={userDiv}
        setUserDiv={setUserDiv}/>
      )}
    </>
  );
}

export default AllOrder;
