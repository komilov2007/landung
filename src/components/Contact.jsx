import React from 'react';

const Contact = () => {
  return (
    <section
      id="contact"
      className="bg-[#0A0E16] text-white py-20 px-6 text-center"
    >
      <div className="max-w-2xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          Tell <span className="text-cyan-400">us</span> about your amazing
          project
        </h2>

        <form className="space-y-4 mt-8">
          <input
            type="text"
            placeholder="Name"
            className="w-full p-3 rounded-md bg-gray-900 border border-gray-700 focus:border-cyan-400 outline-none"
          />
          <input
            type="email"
            placeholder="Email"
            className="w-full p-3 rounded-md bg-gray-900 border border-gray-700 focus:border-cyan-400 outline-none"
          />
          <textarea
            rows="4"
            placeholder="Message"
            className="w-full p-3 rounded-md bg-gray-900 border border-gray-700 focus:border-cyan-400 outline-none"
          ></textarea>

          <button
            type="submit"
            className="bg-cyan-500 hover:bg-cyan-600 px-8 py-3 rounded-lg font-semibold text-white transition"
          >
            Get a free consultation
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;
