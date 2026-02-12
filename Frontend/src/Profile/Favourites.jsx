import axios from 'axios'
import React, { useEffect, useState } from 'react'
import Bookcard from '../Bookcard/Bookcard'

const Favourites = () => {
  const[favouriteBooks,setFavouriteBooks] =useState([])

  const headers ={
    id:localStorage.getItem("id"),
    authorization:`Bearer ${localStorage.getItem("token")}`

  }
  useEffect(()=>{
    const fetch = async ()=>{
    const response = await axios.get('http://localhost:1000/api/v3/bookstore/get-favourite-books',{headers});
    setFavouriteBooks(response.data.data)}
    
    fetch();


  },[favouriteBooks])
  
  
  return (
<>
{ favouriteBooks && favouriteBooks.length===0 &&(<div className='text-5xl font-semibold h-[100%] flex  items-center 
       justify-center text-zinc-600'>No books in favourites</div>)}
    
    <div className='grid grid-cols-4 gap-3 '>
      
      {favouriteBooks && favouriteBooks.map((items,i)=>(
      <div key={i}>
        <Bookcard data={items} favourite={true}/>
        </div>
        

    ))}</div>
  
  

</>
  )
}

    
export default Favourites