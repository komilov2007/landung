import React from 'react';
import Video from '../assets/video.png';
const Hero = () => {
  return (
    <section className="min-h-screen flex flex-col justify-center items-center text-center bg-[#0A0E16] pt-24">
      <h2 className="text-3xl md:text-5xl font-semibold mb-6">
        Is Your Website <span className="text-cyan-400">Good Enough?</span>
      </h2>
      <button className="bg-cyan-500 hover:bg-cyan-600 text-white px-6 py-3 rounded-md text-lg">
        Check this now!
      </button>
      <div className="flex flex-wrap justify-center gap-6 mt-16 max-w-5xl">
        <div className="w-80 h-56 bg-gray-800 rounded-lg">
          <img src={Video} alt="" />
        </div>
        <div className="w-80 h-56 bg-gray-800 rounded-lg">
          <img src={Video} alt="" />
        </div>{' '}
        <div className="w-80 h-56 bg-gray-800 rounded-lg">
          <img src={Video} alt="" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
