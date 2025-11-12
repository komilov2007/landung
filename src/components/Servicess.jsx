import React from 'react';

const Services = () => {
  return (
    <section id="services" className="bg-white text-gray-900 py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-12">Our Services</h2>

        <div className="grid lg:grid-cols-2 gap-10 items-start">
          <div className="space-y-6">
            <div className="bg-gray-50 p-6 rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold text-cyan-600">
                Web Development
              </h3>
              <p className="text-gray-600 mt-2 text-sm">
                We build scalable, high-performance web solutions using modern
                technologies and best coding practices.
              </p>
            </div>

            <div className="bg-gray-50 p-6 rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold text-cyan-600">
                SEO Optimisation
              </h3>
              <p className="text-gray-600 mt-2 text-sm">
                Our SEO specialists ensure your website ranks higher and
                attracts the right audience.
              </p>
            </div>

            <div className="bg-gray-50 p-6 rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold text-cyan-600">PPC, SMM</h3>
              <p className="text-gray-600 mt-2 text-sm">
                We create targeted ad campaigns that drive results and brand
                awareness.
              </p>
            </div>
          </div>

          <div className="bg-gray-100 p-6 rounded-2xl shadow-lg">
            <h4 className="font-bold text-xl mb-4">Product Design</h4>
            <div className="space-y-3">
              <div className="bg-white rounded-lg p-4">
                <h5 className="font-semibold text-cyan-600">UI/UX Design</h5>
                <p className="text-sm text-gray-600">
                  We craft beautiful and user-friendly interfaces.
                </p>
              </div>
              <div className="bg-white rounded-lg p-4">
                <h5 className="font-semibold text-cyan-600">Web Development</h5>
                <p className="text-sm text-gray-600">
                  Building responsive and fast web apps.
                </p>
              </div>
              <div className="bg-white rounded-lg p-4">
                <h5 className="font-semibold text-cyan-600">Branding</h5>
                <p className="text-sm text-gray-600">
                  Creating visual identity for your business.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
