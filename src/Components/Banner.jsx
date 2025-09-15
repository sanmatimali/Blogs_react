import React from 'react'
import { Link } from 'react-router-dom'
import {FaArrowRight} from "react-icons/fa6"

const Banner = () => {
  return (
    <div className='px-4 py-32 bg-black mx-auto'>
        <div className='text-white text-center'>
            <h1 className='text-4xl lg:text-6xl leading-snug font-bold mb-5'>Welcome To Our Blog  </h1>
            <p className='text-gray-100 lg-w-3/5 mx-auto mb-5'>today and join a community of write and readers who are passionate about sharing their stories and ideas Lorem ipsum dolor sit amet consectetur, adipisicing elit. Similique, illum.  lorem10</p>
            <div>
                <Link to="/" className='font-medium hover:text-orange-500 inline-flex items-center py-1'>Learn More<FaArrowRight className='mt-1 ml-2 '/> </Link>
            </div>
        </div>
    </div>
  )
}

export default Banner