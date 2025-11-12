import React from 'react';
import Oka from '../assets/oka.png';
const Blog = () => {
  const posts = [
    {
      title: 'IKEA: New problem with stock',
      img: 'https://via.placeholder.com/400x250',
      date: 'Oct 21, 2025',
    },
    {
      title: 'AI in web development and UX design',
      img: 'https://via.placeholder.com/400x250',
      date: 'Oct 18, 2025',
    },
    {
      title: 'Corporate growth in tech sector',
      img: 'https://via.placeholder.com/400x250',
      date: 'Oct 15, 2025',
    },
    {
      title: 'Future of automation in 2026',
      img: 'https://via.placeholder.com/400x250',
      date: 'Oct 12, 2025',
    },
  ];

  return (
    <section id="blog" className="bg-white py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-12">Blog</h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {posts.map((p, i) => (
            <div
              key={i}
              className="bg-gray-50 rounded-xl shadow hover:shadow-lg transition overflow-hidden"
            >
              <img
                src={Oka}
                alt={p.title}
                className="w-full h-44 object-cover"
              />
              <div className="p-4">
                <p className="text-xs text-gray-500 mb-1">{p.date}</p>
                <h3 className="font-semibold text-lg text-gray-800">
                  {p.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Blog;
