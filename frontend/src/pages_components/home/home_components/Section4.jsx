import React from 'react'
import Form from '../home_section4/Form'
import Services from '../home_section4/Services'

const Section4 = () => {
  return (
    <div className='h-[75vh] bg-amber-50 flex justify-around border-t border-gray-500 px-10'>
      <Services />
      <Form />
    </div>
  )
}

export default Section4
