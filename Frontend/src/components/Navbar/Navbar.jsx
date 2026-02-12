import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FaGripLines } from "react-icons/fa";
import { useSelector } from 'react-redux';


const Navbar = () => {
  const Links = [
    { title: "Home", link: "/" },
    { title: "All-Books", link: "/all-books" },
    { title: "Cart", link: "/cart" },
    { title: "Profile", link: "/profile" },
    { title: "Admin-Profile", link: "/profile" },
  ];
  const isLoggedIn = useSelector(function (state) {
    return state.auth.isLoggedIn

  })
  const role = useSelector((state)=>state.auth.role)
  if (isLoggedIn === false) {
    Links.splice(2, 3)
  }
  
  if(isLoggedIn ===true && role==="admin"){
    Links.splice(3,1)
  }
  if(isLoggedIn ===true && role==="user"){
    Links.splice(4,1)
  }

  const [mobileNav, setMobileNav] = useState(false);

  return (
    <>
      <nav className="z-50 relative flex bg-zinc-800 text-white px-8 py-2 items-center justify-between">
        <Link to="/" className="flex items-center">
          <img
            className="h-10 me-4"
            src="https://static.vecteezy.com/system/resources/previews/025/431/399/original/book-shop-icon-library-store-or-bookstore-symbol-vector.jpg"
            alt="logo"
          />
          <h1 className="text-2xl font-semibold">Bookstore</h1>
        </Link>


        <div className="hidden md:flex items-center gap-6">
          {Links.map((item, i) => (
            <>
              {item.title === "Profile" || item.title === "Admin-Profile"? <Link
                to={item.link}
                key={i}
                className=" border rounded px-2 py-0.5 hover:shadow-lg border-blue-500 hover:bg-blue-100 hover:text-zinc-900 transition-all duration-300"
              >
                {item.title}
              </Link> : (
                <Link
                  to={item.link}
                  key={i}
                  className="hover:text-blue-500 transition-all duration-300"
                >
                  {item.title}
                </Link>
              )
              }
            </>

          ))}
          {isLoggedIn === false && (
            <>
              <Link
                to="/login"
                className="px-3 mb-1 py-0.5 text-sm font-semibold border border-blue-500 text-white rounded hover:bg-white hover:text-zinc-800 transition-all duration-300"
                onClick={() => setMobileNav(false)}
              >
                Login
              </Link>
              <Link
                to="/signup"
                className="px-3 mb-1 py-0.5 text-sm font-semibold bg-blue-500 rounded hover:bg-white
             hover:text-zinc-800 transition-all duration-300"
                onClick={() => setMobileNav(false)}
              >
                Signup
              </Link>
            </>)}
        </div>


        <button
          className="block md:hidden text-2xl hover:text-zinc-400"
          onClick={() => setMobileNav(!mobileNav)}
        >
          <FaGripLines />
        </button>
      </nav>
      {mobileNav && (
        <div className="bg-zinc-800 h-screen fixed top-0 left-0 w-full z-40 flex flex-col items-center justify-center">
          {Links.map((item, i) => (
            <Link
              to={item.link}
              key={i}
              className="text-white text-4xl mb-8 font-semibold hover:text-blue-500 transition-all duration-300"
              onClick={() => setMobileNav(false)}
            >
              {item.title}
            </Link>
          ))}
          {isLoggedIn === false && (
            <>
              <Link
                to="/login"
                className="px-7 mb-8 py-4 text-3xl font-semibold border border-blue-500 text-white rounded hover:bg-white hover:text-zinc-800 transition-all duration-300"
                onClick={() => setMobileNav(false)}
              >
                Login
              </Link>
              <Link
                to="/signup"
                className="px-7 mb-8 py-4 text-3xl font-semibold bg-blue-500 rounded hover:bg-white hover:text-zinc-800 transition-all duration-300"
                onClick={() => setMobileNav(false)}
              >
                Signup
              </Link>
            </>)}
        </div>
      )}
    </>
  );
};
export default Navbar;
