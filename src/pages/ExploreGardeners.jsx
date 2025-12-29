import React, { useEffect, useState } from 'react';
import Loading from './Loading';

const ExploreGardeners = () => {
  const [gardeners, setGardeners] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('https://gardening-server-side.vercel.app/api/gardeners')
      .then(res => res.json())
      .then(data => {
        setGardeners(data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Failed to fetch gardeners', err);
        setLoading(false);
      });
  }, []);

  if (loading) return <Loading />;

  return (
    <div className="min-h-screen pb-24 bg-gradient-to-br from-green-100 to-green-100 py-16 px-4">
      <h2 className="text-4xl font-bold text-green-800 text-center mb-12">🌿Explore Gardeners</h2>

      <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {gardeners.map((g, idx) => (
          <div
            key={idx}
            className="bg-white p-6 rounded-xl shadow-md border-t-4 border-b-4 border-green-500 hover:shadow-xl transition-all duration-300"
          >
            <img
              src={g.photo}
              alt={g.name}
              className="w-24 h-24 object-cover rounded-full mx-auto border-2 border-green-500 mb-4"
            />
            <h3 className="text-xl font-bold text-center text-green-700">{g.name}</h3>
            <p className="text-center text-sm text-gray-600 mb-2">{g.email}</p>

            <div className="text-sm text-gray-700 mt-2 space-y-1">
              <p><strong>Age:</strong> {g.age}</p>
              <p><strong>Gender:</strong> {g.gender}</p>
              <p>
                <strong>Status:</strong>
                <span className={`ml-1 px-2 py-0.5 rounded text-white text-xs ${g.status === 'active' ? 'bg-green-500' : 'bg-yellow-500'}`}>
                  {g.status}
                </span>
              </p>
              <p><strong>Experience:</strong> {g.experience}</p>
              <p><strong>Total Shared Tips:</strong> {g.totalTips || 0}</p>
              <p><strong>Bio:</strong> {g.bio}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ExploreGardeners;
