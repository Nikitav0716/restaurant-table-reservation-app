import React from 'react';
import drinksImg from '../assets/drink1.jpg';
import breakfastImg from '../assets/breakfast1.jpg';
import appetizerImg from '../assets/serv3.jpg';
import line from '../assets/line.png';

// optional: you could import a texture image for card backgrounds if available

const Service = () => (
  <section className="py-16">
    <h2 className="text-3xl font-bold text-center">Our Services</h2>
    <div className='bg3 flex'>
      {/* first service - Breakfast */}
      <div className='w-1/3 flex flex-col items-center'>
        <div className='p-16 bg-black/70 w-full'>
          <img src={line} alt="" className='-mb-2 w-45 mx-auto'/>
          <h2 className='🟧 text-amber-300 text-center text-4xl'>Breakfast</h2>
          <p className='text-center mt-3'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Labore hic ex voluptates eveniet dolorum natus porro veniam quidem expedita tempore dolores, eos sunt asperiores quia veritatis cumque provident non. Minima!</p>
        </div>
        <div>
          <img src={breakfastImg} alt="" className='h-160 w-full object-cover'/>
        </div>
      </div>

      {/* second service - Drinks */}
      <div className='w-1/3 flex flex-col items-center'>
        <div>
          <img src={drinksImg} alt="" className='h-96 w-full object-cover'/>
        </div>
        <div className='p-16 bg-black/70 w-full'>
          <img src={line} alt="" className='-mb-2 w-45 mx-auto'/>
          <h2 className='🟧 text-amber-300 text-center text-4xl'>Drinks</h2>
          <p className='text-center mt-3'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Labore hic ex voluptates eveniet dolorum natus porro veniam quidem expedita tempore dolores, eos sunt asperiores quia veritatis cumque provident non. Minima!</p>
        </div>
      </div>

      {/* third service - Appetizers */}
      <div className='w-1/3 flex flex-col items-center'>
        <div className='p-16 bg-black/70 w-full'>
          <img src={line} alt="" className='-mb-2 w-45 mx-auto'/>
          <h2 className='🟧 text-amber-300 text-center text-4xl'>Appetizers</h2>
          <p className='text-center mt-3'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Labore hic ex voluptates eveniet dolorum natus porro veniam quidem expedita tempore dolores, eos sunt asperiores quia veritatis cumque provident non. Minima!</p>
        </div>
        <div>
          <img src={appetizerImg} alt="" className='h-160 w-full object-cover'/>
        </div>
      </div>
    </div>
  </section>
);

export default Service;
