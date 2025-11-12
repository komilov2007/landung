import React, { useState } from 'react';

const FAQ = () => {
  const faqs = [
    'Do you have all your team in-house?',
    'How can I get a quote for my project?',
    'How can I control the project?',
    'Who can recommend your software agency?',
  ];

  const [open, setOpen] = useState(null);

  return (
    <section id="faq" className="bg-[#0A0E16] text-white py-20 px-6">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-12">FAQ</h2>

        <div className="space-y-4">
          {faqs.map((q, i) => (
            <div
              key={i}
              onClick={() => setOpen(open === i ? null : i)}
              className="bg-gray-900 rounded-xl p-5 cursor-pointer border border-gray-800 hover:border-cyan-500 transition"
            >
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-medium">{q}</h3>
                <span className="text-cyan-400">{open === i ? '–' : '+'}</span>
              </div>
              {open === i && (
                <p className="text-gray-400 mt-3 text-sm">
                  Lorem ipsum dolor sit amet consectetur adipisicing elit.
                  Numquam impedit possimus quae quidem.
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
