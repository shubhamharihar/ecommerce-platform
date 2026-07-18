import React, { useEffect } from 'react'
import Section1 from '../pages_components/home/home_components/Section1'
import Section2 from '../pages_components/home/home_components/Section2'
import { useState } from 'react'
import Section3 from '../pages_components/home/home_components/Section3'
import Demo from '../assets/Demo'
import Section4 from '../pages_components/home/home_components/Section4'
import Footer from '../components/Footer'

const Home = () => {

  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY)

    window.addEventListener("scroll", handleScroll)

    return () => window.removeEventListener("scroll", handleScroll)
  })

  return (
    <div className="relative min-h-screen overflow-hidden">
      <div>
        <div
          className='h-screen absolute inset-0 -z-10 bg-cover bg-center bg-[url("https://plus.unsplash.com/premium_photo-1699973056666-b1eed2289d75?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1pbi1zYW1lLXNlcmllc3w0fHx8ZW58MHx8fHx8")]'

          style={{ backgroundPosition: `center ${scrollY * 0.25}px` }}>
          <div className='h-screen bg-black/50'></div>
        </div>
      </div>

      <Section1 />
      <Section2 />
      <Section3 />
      <Section4 />
      <Footer />
    </div>
  )
}

export default Home
