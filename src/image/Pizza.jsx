import React from 'react'
import Bg from '../assets/pizza.jpg'

function Pizza() {
  return (
    <div
      className="min-h-screen w-full bg-cover bg-center flex flex-col justify-center items-center text-center px-4"
      style={{ backgroundImage: `url(${Bg})` }}
    >
      <h1 className="text-4xl sm:text-6xl font-bold text-orange-400 drop-shadow-lg">
        Pizza House
      </h1>
      <p className="text-lg sm:text-2xl text-white mt-4 drop-shadow-lg">
        Pizza House and Online Order Service
      </p>
      <button className="bg-red-800 px-6 py-3 rounded-md text-white mt-8 hover:bg-red-700 transition">
        Order Now
      </button>
    </div>
  )
}

export default Pizza
