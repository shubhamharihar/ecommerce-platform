import React from 'react'
import { useNavigate } from 'react-router-dom'

const Middle = () => {
  const navigate = useNavigate()

  return (
    <div className='flex'>
      <div className='w-1/2 h-full'></div>

      <div className='w-1/2 min-h-screen px-20 flex-col justify-center pt-25'>
        <div className='text-8xl text-white py-6 font-bold'>Get All Your <br />Essentials</div>
        <div className='text-gray-300 text-lg tracking-widest pt-5'>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Deleniti inventore expedita quisquam explicabo ipsum maxime est! Voluptas velit sint, enim explicabo debitis iure! Temporibus asperiores exercitationem provident, soluta ea suscipit!</p>
        </div>
        <div className='w-full flex justify-center py-10'>
          <div 
          onClick={() => navigate("/shop")}
          className='cursor-pointer  transition hover:scale-105 text-xl font-semibold border-2 border-white w-50 h-15 rounded-2xl flex justify-center items-center text-gray-200'>
            <button className='cursor-pointer'>SHOP NOW</button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Middle
