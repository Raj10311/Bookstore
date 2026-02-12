import React, { useEffect } from 'react'
import Home from './pages/Home'
import Navbar from './components/Navbar/Navbar'
import Footer from './components/Footer/Footer'
import { Route, Routes } from "react-router-dom"
import Allbooks from './pages/Allbooks'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Cart from './pages/Cart'
import Profile from './pages/Profile'
import AllOrder from './pages/AllOrder'
import ViewBookDetails from './components/ViewBookDetails/ViewBookDetails'
import { useDispatch, useSelector } from 'react-redux'
import { authActions } from './store/auth'
import Favourites from './Profile/Favourites'
import Userorderhistory from './Profile/Userorderhistory'
import Settings from './Profile/Settings'
import Addbook from './pages/Addbook'
import Updatebok from './pages/Updatebok'

const App = () => {
  const dispatch = useDispatch()
  const role= useSelector((state)=>state.auth.role)
  useEffect(()=>{
    if(
      localStorage.getItem("id") &&
      localStorage.getItem("token")&&
      localStorage.getItem("role")

    ){
      dispatch(authActions.login())
      dispatch(authActions.changeRole(localStorage.getItem("role")))

    }
  },[])

  return (
    <div>

      <Navbar />
      <Routes>
        <Route exact path='/' element={<Home />} />
        <Route exact path='/all-books' element={<Allbooks />} />
        <Route exact path='/cart' element={<Cart />} />
        <Route exact path='/profile' element={<Profile />}>
        {role ==="user"?<Route index element={<Favourites/>} />:<Route index element={<AllOrder/>} />}
        {role==="admin" &&<Route exact path='/profile/add-book' element={<Addbook />}/>}
        
         
         <Route exact path='/profile/orderhistory' element={<Userorderhistory />}/>
         
         <Route exact path='/profile/settings' element={<Settings/>}/>
        
         
         </Route>
       
        <Route exact path='/view-book-details/:id' element={<ViewBookDetails />} />
        <Route exact path='/updatebook/:id' element={<Updatebok />} />
        <Route exact path='/Login' element={<Login />} />
        <Route exact path='/Signup' element={<Signup />} />



      </Routes>


      <Footer />

    </div>
  )
}

export default App