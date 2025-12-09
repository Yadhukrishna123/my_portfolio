import React from 'react'
import { FaLaptopCode } from "react-icons/fa";


const Hero = () => {
   return (
    <section id="hello" className="bg-emerald-50 min-h-screen pt-24 sm:pt-32 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 grid md:grid-cols-2 gap-8 lg:gap-10 items-center">
        
        <div className="text-center md:text-left order-2 md:order-1">
          <p className="tracking-widest text-xs sm:text-sm text-gray-500 mb-3">
            HELLO, I'M A
          </p>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-tight">
            Full Stack <br />
            <span className="text-emerald-400">Developer.</span>
          </h1>

          <p className="mt-4 sm:mt-6 text-base sm:text-lg text-gray-500 max-w-md mx-auto md:mx-0">
            Hi I'm Yadhu Krishna, a passionate Full Stack Developer based in
            the Kerala. Welcome to my portfolio world.
          </p>

          <button className="mt-6 sm:mt-8 bg-emerald-400 text-white px-6 sm:px-8 py-2.5 sm:py-3 rounded-full font-semibold hover:bg-emerald-500 transition text-sm sm:text-base">
            MORE ABOUT ME
          </button>
        </div>

        <div className="relative flex justify-center order-1 md:order-2">
          <div className="absolute w-80 h-80 sm:w-96 sm:h-96 lg:w-[450px] lg:h-[450px] bg-emerald-200 rounded-full blur-3xl"></div>

          <img
            src="https://res.cloudinary.com/dnqlt6cit/image/upload/v1765216629/gn5zcyc0qe1xame80yjr.jpg"
            alt="profile"
            className="relative w-72 h-72 sm:w-80 sm:h-80 lg:w-96 lg:h-96 rounded-full object-cover border-4 sm:border-8 border-white shadow-xl"
          />

          <div className="absolute -bottom-2 sm:bottom-4 left-1/2 -translate-x-1/2 bg-white px-3 sm:px-5 py-2 sm:py-3 rounded-xl shadow-lg flex items-center gap-2 sm:gap-3">
            <FaLaptopCode className="text-emerald-400 text-lg sm:text-xl" />
            <div>
              <h4 className="font-semibold text-gray-800 text-xs sm:text-base">Full Stack</h4>
              <p className="text-xs sm:text-sm text-gray-500">Development</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero