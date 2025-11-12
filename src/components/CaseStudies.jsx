import React from 'react';
import Oka from '../assets/oka.png';
const CaseStudies = () => {
  const cases = [
    {
      title: 'Modern look for the SaaS company',
      img: { Oka },
    },
    {
      title: 'Corporate website for enterprise',
      img: { Oka },
    },
    {
      title: 'Responsive media house website',
      img: { Oka },
    },
  ];

  return (
    <section
      id="projects"
      className="bg-[#0A0E16] text-white py-20 px-6 md:px-16"
    >
      <h2 className="text-4xl font-bold text-center mb-12">Case Studies</h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {cases.map((c, i) => (
          <div
            key={i}
            className="bg-gray-800 rounded-xl overflow-hidden shadow-lg hover:scale-105 transition-transform"
          >
            <img
              src={Oka}
              alt={cases.title}
              className="w-full h-56 object-cover"
            />
            <div className="p-6">
              <h3 className="font-semibold text-lg">{c.title}</h3>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default CaseStudies;
