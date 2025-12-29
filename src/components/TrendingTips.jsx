import React, { useEffect, useState } from 'react';
import Loading from '../pages/Loading';



const TrendingTips = () => {
  const [tips, setTips] = useState([]);
  const [loading, setLoading] = useState(true); 

  useEffect(() => {
    fetch('https://gardening-server-side.vercel.app/api/tips/trending')
      .then(res => res.json())
      .then(data => {
        setTips(data);
        setLoading(false); 
      })
      .catch(err => {
        console.error('Failed to load trending tips', err);
        setLoading(false); 
      });
  }, []);

  if (loading) return <Loading />; 

  return (
    <div className="max-w-5xl mx-auto mt-20 mb-20 px-4">
      <h2 className="text-3xl font-bold text-green-700 mb-8 text-center">
        🌿 Top Trending Garden Tips
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 mt-12 gap-8">
        {tips.map((tip) => (
          <div
            key={tip._id}
            className="bg-white border border-green-200 rounded-xl overflow-hidden shadow-md hover:shadow-xl hover:scale-[1.03] transition-all duration-300 cursor-pointer"
          >
            <img
              src={tip.imageUrl}
              alt={tip.title}
              className="w-full h-48 object-cover"
            />

            <div className="p-4 space-y-2 text-green-900">
              <h3 className="text-lg font-bold text-green-800">{tip.title}</h3>
              <p className="text-sm">
                <strong>Category:</strong> {tip.category}
              </p>
              <p className="text-sm">
                <strong>Difficulty:</strong> {tip.difficulty}
              </p>
              <p className="text-sm text-gray-600">
                {tip.description.slice(0, 85)}...
              </p>
              <p className="text-sm text-gray-600">
                ❤️{tip.totalLiked || 0} Likes
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TrendingTips;
