import React, { useEffect, useState } from 'react';
import Loading from '../pages/Loading';

const FeaturedGardeners = () => {
  const [gardeners, setGardeners] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('https://gardening-server-side.vercel.app/api/gardeners/active')
      .then(res => res.json())
      .then(data => {
        setGardeners(data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Error loading gardeners:', err);
        setLoading(false); 
      });
  }, []);

  if (loading) return <Loading />;

  return (
    <div className="bg-gradient-to-r from-green-100 via-green-50 to-green-100 py-16 px-4">
      <h2 className="text-4xl font-bold text-center text-green-800 mb-12 tracking-wide">
        🌿Featured Gardeners
      </h2>

      <div className="max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {gardeners.map((g, index) => (
          <div
            key={index}
            className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-all duration-300 border-t-4 border-b-4 border-green-500 text-center"
          >
            <img
              src={g.photo}
              alt={g.name}
              className="w-24 h-24 rounded-full mx-auto mb-4 object-cover border-2 border-green-500"
            />
            <h3 className="text-lg font-semibold text-green-800">{g.name}</h3>
            <p className="text-sm text-green-600">{g.email}</p>
            <p className="mt-2 text-sm text-gray-700 italic">{g.bio}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FeaturedGardeners;
