import { React, useState, useEffect } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import axios from 'axios'
import { GrLanguage } from "react-icons/gr";
import Loader from '../../Loader/Loader';
import { FaHeart } from "react-icons/fa";
import { FaCartShopping } from "react-icons/fa6";
import { useSelector } from 'react-redux';
import { FaEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";


const ViewBookDetails = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [Data, setData] = useState()
  const isLoggedIn=useSelector((state)=>state.auth.isLoggedIn)
  const role=useSelector((state)=>state.auth.role)
  
  useEffect(() => {
    const fetch = async () => {
      const response = await axios.get(`http://localhost:1000/api/v2/bookstore/get-book-by-id/${id}`);
      

      setData(response.data.data);

    }; fetch()

  }, [])
  const headers ={
    id:localStorage.getItem("id"),
    authorization:`Bearer ${localStorage.getItem("token")}`,
    bookid:id
    
  }
  const handlefavourites = async()=>{
    const response = await axios.put(`http://localhost:1000/api/v3/bookstore/add-book-to-favourite`,{},{headers})
    alert(response.data.message)

  }
  const handleCart = async()=>{
    const response = await axios.put(`http://localhost:1000/api/v4/bookstore/add-to-cart`,{},{headers})
    alert(response.data.message)

  }
  const deletebook= async ()=>{
    try{
      const response = await axios.delete(`http://localhost:1000/api/v2/bookstore/deletebook`,{headers})
      alert(response.data.message)
      navigate('/all-books')
    }
    catch(error){
      console.log(error)

    }
    
    

  }


  return (
    <>{Data && (
      <div className='px-4 md:px-12 py-8 bg-zinc-900 flex flex-col md:flex-row gap-8'>
        
        <div className='rounded p-12 w-full lg:w-3/6 bg-zinc-900'>
          <div className='flex justify-around bg-zinc-800  w-full'>
            <img src={Data.url} alt='/' className='h-[50vh] w-full lg:h-[71vh] rounded' />
            </div>
            {isLoggedIn===true && role==="user" &&(<>
            <div className='flex md:flex-row ms-6 gap-3 md:gap-8'>
            <button className='bg-white  text-3xl md:text-3xl rounded-full p-2 mt-4 text-red-600 'onClick={handlefavourites}><FaHeart/>
            </button>
          <button className='bg-white full text-2xl md:text-3xl rounded-full  px-3 md:p-2 mt-4 mx-2 text-blue-600'
           onClick={handleCart}
          ><FaCartShopping/></button> 
          </div>
          </>)}
          {isLoggedIn===true && role==="admin" &&(<>
            <div className='flex md:flex-row ms-6 gap-3 md:gap-8'>
            <Link to={`/updatebook/${id}`} className='bg-white  text-3xl md:text-3xl rounded-full p-2 mt-4'><FaEdit/>
            </Link>
          <button className='bg-white full text-2xl md:text-3xl rounded-full  px-3 md:p-2 mt-4 mx-2
           text-red-500' onClick={deletebook}><MdDelete/></button> 
          </div>
          </>)}

          
          
          </div>
          
          

        <div className='px-4 md:px-12 py-10 w-3/6'>
          <h1 className='text-4xl text-zinc-300 font-semibold'>{Data.title}</h1>
          <p className='text-zinc-400 mt-1'>by: {Data.author}</p>
          <p className='text-zinc-500 mt-4 text-xl'>{Data.desc}</p>
          <p className='flex mt-4 items-center justify-start text-zinc-400'>
            <GrLanguage className='me-3' />
            {Data.language}

          </p>
          <p className='mt-4 text-zinc-100 text-3xl font-semibold'>
            Price in inr: { Data.price}
          </p>
        </div>
      </div>
    
    )}
    {!Data && <div className='h-screen bg-zinc-900 flex items-center justify-center'><Loader/></div>}
    
    
    </>
    
    
      
      

  )
}

export default ViewBookDetails