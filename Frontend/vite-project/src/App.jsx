import React from 'react'
import Navbar from './Components/Navbar'
import Hero from './Components/Hero'
import Service from './Components/service'      // <– use capital “S”, same as the file
import MenuDisplay from './Components/MenuDisplay'
import Reservation from './Components/ReservationForm'
import Footer from './Components/Footer'        // added

const App  = () => {
  return (
   <div className="bg-black min-h-screen text-white">
      <Navbar />
      <Hero />
      <Service />
      <MenuDisplay/>
      <Reservation />
      <Footer />
    </div>
  )
}

export default App
