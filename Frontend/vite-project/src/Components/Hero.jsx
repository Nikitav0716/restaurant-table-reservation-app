import React from 'react';
import bgImage from '../assets/sandwich.jpg';
import line from '../assets/line2.png';

const Hero = () => {
  return (
    <section
      className="relative py-40 text-center text-white bg-gray-800 overflow-hidden"
      style={{ backgroundImage: `url(${bgImage})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
    >
      {/* overlay to darken the picture and keep text readable */}
      <div className="absolute inset-0 bg-black opacity-40"></div>

      <div className="relative z-10 flex flex-col items-center justify-center">
        <h1 className="text-5xl font-bold">Welcome to Balaji Restaurant</h1>
        <p className="mt-4">Reserve your table online.</p>
        <img src={line} alt="divider" className="mb-4 w-32 mx-auto" />
        <h2 className="text-lg uppercase tracking-wide mb-2">where Delight meets Taste</h2>
        <h1 className="text-4xl font-extrabold mb-6">Balaji Restaurant</h1>
        <button className="bg-white text-black px-6 py-2 rounded-full font-bold hover:bg-gray-200 transition duration-300">
          Book a Table
        </button>
      </div>
    </section>
  );
};

export default Hero;
