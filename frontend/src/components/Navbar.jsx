import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className='flex justify-between p-5 bg-amber-50 h-30'>
      <div className='h-full flex items-center pl-10 text-2xl font-semibold'>
        <span className=''>shop</span><span>Sphere</span>
      </div>

      <div className='text-gray-800 flex justify-evenly text-lg items-center'>
        <div className='flex justify-between'>
          <Link to="/" className='mx-8 transition-all duration-300  relative inline-block
             after:absolute
             after:left-0
             after:-bottom-1
             after:h-0.5
             after:w-0
             after:bg-gray-700
             after:transition-all
             after:duration-300
             hover:after:w-full'>
            Home
          </Link>
          <Link to="/shop" className='mx-8 transition-all duration-300
           relative inline-block
             after:absolute
             after:left-0
             after:-bottom-1
             after:h-0.5
             after:w-0
             after:bg-gray-700
             after:transition-all
             after:duration-300
             hover:after:w-full'>
            Shop
          </Link>
          <Link to="/about" className='mx-8 transition-all duration-300 
          relative inline-block
             after:absolute
             after:left-0
             after:-bottom-1
             after:h-0.5
             after:w-0
             after:bg-gray-700
             after:transition-all
             after:duration-300
             hover:after:w-full'>
            About
          </Link>
        </div>

        <div className=' 
                transition-all duration-300
            hover:border-gray-700  
            hover:shadow-[0_0_18px_rgba(120,120,120,0.4)]

            focus-within:shadow-[0_0_18px_rgba(120,120,120,0.4)]
            focus-within:border-gray-800 border border-gray-400 h-10 w-90 rounded-full flex justify-center items-center
            ml-8'>
          <input type="text" className='w-4/5 outline-none text-gray-700 mx-5 text-base placeholder:text-gray-400' placeholder='Search your favorites ' />
          <span className='mr-3 cursor-pointer'>
            <img src="https://cdn-icons-png.flaticon.com/128/3031/3031293.png" alt="" className='h-5'/>
          </span>
        </div>

        <div className='mx-5 cursor-pointer'><button className='cursor-pointer transition-all duration-300 
        relative inline-block
             after:absolute
             after:left-0
             after:-bottom-1
             after:h-0.5
             after:w-0
             after:bg-gray-700
             after:transition-all
             after:duration-300
             hover:after:w-full'>Sign In</button></div>
      </div>
    </div>
  )
}

export default Navbar
