import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import Logo from './image/logo'
import Pizza from './image/pizza'



const Header = () => {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      {/* Navbar */}
      <nav className="bg-slate-950 shadow-md sm:justify-between">
        <div className="flex justify-between sm:justify-around items-center w-full h-[70px] px-4 sm:px-10">
          {/* Logo */}
          <Logo />

          {/* Desktop Nav */}
          <div className="hidden sm:flex text-white gap-8 items-center">
            <Link to="/" className="hover:text-orange-400">Home</Link>
            <Link to="/Shop" className="hover:text-orange-400">Shop</Link>
            <Link to="/Contact" className="hover:text-orange-400">Contact</Link>
          </div>

          {/* Desktop Button */}
          <div className="hidden sm:block">
            <button className="bg-red-700 px-3 py-1 rounded-md text-white">Sign Up</button>
          </div>

          {/* Mobile Hamburger */}
          <button 
            className="sm:hidden text-white text-2xl"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? "✖" : "☰"}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="sm:hidden flex flex-col bg-slate-900 text-white p-4 space-y-3">
            <Link to="/" className="hover:text-orange-400">Home</Link>
            <Link to="/Shop" className="hover:text-orange-400">Shop</Link>
            <Link to="/Contact" className="hover:text-orange-400">Contact</Link>
            <button className="bg-red-700 px-3 py-1 rounded-md">Sign Up</button>
          </div>
        )}
      </nav>

      {/* Pizza Section */}
      <Pizza />
    
    </>
  )
}

export default Header
