import React from 'react'
import FooterSection1 from '../footer_sections/FooterSection1'
import FooterSection2 from '../footer_sections/FooterSection2'

const Footer = () => {
  return (
    <div className='h-[50vh] bottom-0 bg-black/80'>
      <FooterSection1 />
      <FooterSection2 />
    </div>
  )
}

export default Footer
