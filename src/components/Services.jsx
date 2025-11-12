import React from 'react';

const Services = () => {
  return (
    <section
      id="services"
      className="bg-[#0A0E16] mt-[10%] text-white py-20 px-6"
    >
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-4xl font-bold mb-10">Our Services</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="bg-gray-800 p-8 rounded-xl hover:scale-105 transition-transform">
            <h3 className="text-xl font-semibold mb-3 text-cyan-400">
              Web Development
            </h3>
            <p className="text-gray-300 text-sm">
              We build fast, modern, and responsive websites.
            </p>
          </div>

          <div className="bg-gray-800 p-8 rounded-xl hover:scale-105 transition-transform">
            <h3 className="text-xl font-semibold mb-3 text-cyan-400">
              UI/UX Design
            </h3>
            <p className="text-gray-300 text-sm">
              Clean, creative, and user-friendly designs for any device.
            </p>
          </div>

          <div className="bg-gray-800 p-8 rounded-xl hover:scale-105 transition-transform">
            <h3 className="text-xl font-semibold mb-3 text-cyan-400">
              SEO & Analytics
            </h3>
            <p className="text-gray-300 text-sm">
              Boost your visibility and track real performance metrics.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
export default Services;
