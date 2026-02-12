import React from 'react'
import Loader from '../Loader/Loader'
import { Link } from 'react-router-dom'
import axios from 'axios'
import { useSelector } from 'react-redux'


const Bookcard = ({ data, favourite }) => {
  const headers = {
    id: localStorage.getItem("id"),
    authorization: `Bearer ${localStorage.getItem("token")}`,
    bookid: data._id


  }
  const role = useSelector((state) => state.auth.role)
  const handleremoveFavourites = async () => {
    const response = await axios.put(`http://localhost:1000/api/v3/bookstore/remove-book-from-favourite`, {}, { headers })

    alert(response.data.message)
  }



  return (
    <>
      
        <>
          <Link to={`/view-book-details/${data._id}`}>
            <div className="bg-zinc-800 rounded p-4 flex flex-col">
              <div className="bg-zinc-900 rounded flex items-center justify-center">
                <img
                  src={data.url || "https://via.placeholder.com/150"}
                  alt="/"
                  className="h-[25vh]"
                />
              </div>

              <h2 className="mt-4 text-xl text-zinc-200 font-semibold">
                {data.title}
              </h2>
              <p className="mt-4 text-zinc-400 text-xl font-semibold">
                by {data.author}
              </p>
              <p className="mt-4 text-zinc-200 text-xl font-semibold">
                Inr.{data.price}
              </p>
            </div>
          </Link>

          {favourite && (
            <button
              className="bg-yellow-100 text-xl px-4 py-2 rounded border border-yellow-500 text-zinc-700 mt-2 hover:bg-yellow-200 transition-colors duration-200"
              onClick={handleremoveFavourites}
            >
              Remove from favourites
            </button>
          )}
        </>
      
    </>
  );
};

export default Bookcard;
