import React from 'react'

const Section2 = () => {


  return (
    <div className='h-screen bg-amber-50 flex justify-evenly'>

      <div className='bg-[url("https://images.unsplash.com/photo-1664194284255-c90c785c6d5c?q=80&w=1148&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D")] bg-cover bg-position-[center_70%] w-3/5 my-25 mx-10 rounded-lg flex flex-col justify-center'>
        <div className='text-gray-500 pl-20 text-2xl py-8'>Casual Collection</div>
        <div className='text-5xl font-extrabold pl-20'>Street <br />Wear</div>

        <p className='text-gray-500 pl-20 pr-70 py-8'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Omnis magni consequatur eveniet quos minus nam dicta facilis sequi delectus iusto!</p>
        <div className='cursor-pointer group flex items-center gap-2 text-black text-xl font-semibold pl-20 w-45'>
          <span className='underline'>Explore</span>
          <span className='transition-all duration-200 group-hover:translate-x-3 text-3xl'>→</span>
        </div>
      </div>

      <div className='w-2/5 my-25 flex flex-col gap-5'>

        <div className='bg-[url("https://images.unsplash.com/photo-1634316427452-3eac60a2803d?q=80&w=1632&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D")] bg-cover bg-position-[center_70%] mr-10 rounded-lg items-center h-1/2'>
          <div className='text-gray-500 pl-20 text-2xl pt-8 pb-3'>Basic Collection</div>
          <div className='text-5xl font-extrabold pl-20'>Shoes</div>
          <div className='cursor-pointer group flex items-center gap-2 text-black text-xl font-semibold pl-20 w-45'>
            <span className='underline'>Explore</span>
            <span className='transition-all duration-200 group-hover:translate-x-3 text-3xl'>→</span>
          </div>
        </div>

        <div className='bg-[url("https://plus.unsplash.com/premium_photo-1663036446053-0cc20adf63bd?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjV8fHdpbnRlciUyMGhhdHxlbnwwfDB8MHx8fDA%3D")] bg-cover bg-position-[center_70%] mr-10 rounded-lg items-center h-1/2'>
          <div className='text-gray-500 pl-20 text-2xl pt-8 pb-3'>Best Selling</div>
          <div className='text-5xl font-extrabold pl-20'>Woolean <br />Hat</div>
          <div className='cursor-pointer group flex items-center gap-2 text-black text-xl font-semibold pl-20 w-45'>
            <span className='underline'>Explore</span>
            <span className='transition-all duration-200 group-hover:translate-x-3 text-3xl'>→</span>
          </div>
        </div>

      </div>
    </div>
  )
}

export default Section2
