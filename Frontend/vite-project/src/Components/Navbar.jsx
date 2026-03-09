import React from 'react'

const Navbar = () => {
  return (
    <header className="w-full bg-black">
      <nav className="max-w-[1200px] mx-auto flex items-center justify-between px-6 py-4">
        <div className="text-white">
          <h1 className="font-extrabold text-2xl tracking-wider">Balaji Restaurant</h1>
        </div>

        <ul className="flex gap-10 items-center">
          <li className="text-white font-bold text-sm uppercase cursor-pointer hover:opacity-80">Home</li>
          <li className="text-white font-bold text-sm uppercase cursor-pointer hover:opacity-80">Reservation</li>
          <li className="text-white font-bold text-sm uppercase cursor-pointer hover:opacity-80">Menu</li>
          <li className="text-white font-bold text-sm uppercase cursor-pointer hover:opacity-80">Contact</li>
        </ul>
      </nav>
    </header>
  )
}

export default Navbar
