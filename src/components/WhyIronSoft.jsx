import React from 'react';

const WhyIronSoft = () => {
  const items = [
    'High-quality development',
    'Reliable team',
    'Fast delivery',
    'Technical excellence',
    'Full transparency',
  ];

  return (
    <section id="about" className="bg-white text-gray-900 py-20 px-6 md:px-16">
      <h2 className="text-4xl font-bold text-center mb-12">Why IronSoft</h2>
      <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-6 text-center">
        {items.map((item, i) => (
          <div
            key={i}
            className="bg-gray-100 p-6 rounded-xl shadow hover:shadow-lg transition"
          >
            <h3 className="font-semibold text-lg">{item}</h3>
          </div>
        ))}
      </div>
      <div className="text-center mt-10">
        <button className="bg-cyan-500 hover:bg-cyan-600 text-white px-6 py-3 rounded-lg">
          Get a free consultation
        </button>
      </div>
    </section>
  );
};

export default WhyIronSoft;
