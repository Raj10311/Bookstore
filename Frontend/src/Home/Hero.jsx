import React from 'react'
import BookstoreImg from "../assets/Bookstore.png";
import { Link } from 'react-router-dom';



const Hero = () => {
    return (
        <div className='md:h-[75vh] flex flex-col md:flex-row justify-center' >
            <div className='w-full mb-12 md:mb-0 lg:w-3/6 flex flex-col items-center lg:items-start justify-center'>
                <h1 className='text-4xl lg:text-6xl font-semibold text-yellow-100 text-center lg:text-left'>
                    Discover your next great read.</h1>
                <p className='mt-4 text-xl text-zinc-300 text-center lg:text-left'>
                    Buying books helps us learn new things and grow our knowledge every day.
                    Books give us ideas, skills, and confidence to become better in life.

                </p>
                <div className='mt-8'>
                    <Link to="/all-books" className='text-yellow-100 text-xl lg:text-2xl font-semibold border border-yellow-100 px-10 py-2 
                    hover:bg-zinc-800 rounded-full justify-center'>Discover Books </Link>
                    <div>
                    </div>
                </div>


            </div>
            <div className='w-full lg:w-3/6 h-auto lg:h-[100%] flex items-center justify-center '>
             <img className=""src={BookstoreImg} alt='Bookstore'/>
             </div>
        </div>

    )
}

export default Hero