import React, { useEffect, useState } from 'react'
import Sidebar from '../Profile/Sidebar'
import { Outlet } from 'react-router-dom'
import { useSelector } from 'react-redux'
import axios from 'axios'
import Loader from '../Loader/Loader'
import MobileNav from '../Profile/MobileNav'




const Profile = () => {
  const role =useSelector((state)=>state.auth.role)
  const[profile,setProfile] = useState()
  const headers ={
    id:localStorage.getItem("id"),
    authorization:`Bearer ${localStorage.getItem("token")}`
  }
  //const isLoggedIn = useSelector()
 useEffect(() => {
  const fetchUserInfo = async () => {
    try {
      const response = await axios.get(
        "http://localhost:1000/api/bookstore/get-user-information",
        { headers }
      );
      setProfile(response.data.data);
    } catch (error) {
      console.log(error);
    }
  };

  fetchUserInfo();
}, []);
return (
    <div className='bg-zinc-900 px-2 md:px-2 flex flex-col md:flex-row py-8 gap-4 text-white '>
      {!profile && (
        <div className='w-full h-[100%] flex items-center justify-center'><Loader/>

        </div>)}
      {profile && 
      
      (
      <>
      {role==="admin" &&(
        <div className='w-full md:w-1/6 h-screen '>
        <Sidebar data={profile}/>
        <MobileNav/>

      </div>
      )}
      {role==="user" &&(
        <div className='w-full md:w-1/6 h-screen '>
        <Sidebar data={profile}/>
        <MobileNav/>

      </div>
      )}
      
      <div className='w-5/6'>
    
        <Outlet/>

      </div>
      </>
      )}

      
    </div>
  )
}


export default Profile