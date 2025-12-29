import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router';

const TipDetails = () => {
  const { id } = useParams();
  const [tip, setTip] = useState(null);
  const [liked, setLiked] = useState(false);

  useEffect(() => {
    fetch(`https://gardening-server-side.vercel.app/api/tips/${id}`)
      .then(res => res.json())
      .then(data => setTip(data));
  }, [id]);

  const handleLike = () => {
    if (liked) return;
    fetch(`https://gardening-server-side.vercel.app/api/tips/like/${id}`, {
      method: 'PUT',
    })
      .then(res => res.json())
      .then(() => {
        setTip(prev => ({ ...prev, totalLiked: (prev.totalLiked || 0) + 1 }));
        setLiked(true);
      });
  };

  if (!tip) return <div className="text-center py-10">Loading...</div>;

  return (
    <div
      className="min-h-screen py-10 px-4"
      style={{
        background: 'linear-gradient(to right, #c8e6c9, #a5d6a7)'  // ✅ darker leafy green
      }}
    >
      <div className="max-w-5xl mx-auto bg-white shadow-md rounded-lg p-6 grid md:grid-cols-2 gap-8">
        {/* Left: Image */}
        <img
          src={tip.imageUrl}
          alt={tip.title}
          className="w-full h-full object-cover rounded-md"
        />

        {/* Right: Details */}
        <div className="text-green-900 space-y-4">
          <h2 className="text-3xl font-bold text-green-800">{tip.title}</h2>
          <p className="text-gray-700">{tip.description}</p>

          <div className="text-sm space-y-1">
            <p><strong>🌱 Category:</strong> {tip.category}</p>
            <p><strong>🪴 Plant Type:</strong> {tip.plantType}</p>
            <p><strong>📊 Difficulty:</strong> {tip.difficulty}</p>
            <p><strong>🔒 Availability:</strong> {tip.availability}</p>
            <p><strong>👤 Posted By:</strong> {tip.userName} ({tip.userEmail})</p>
          </div>

          {/* Like Button */}
          <div className="pt-4">
            <button
              onClick={handleLike}
              className={`btn ${liked ? 'bg-green-500' : 'bg-green-700'} text-white hover:bg-green-800`}
              disabled={liked}
            >
              ❤️ Like ({tip.totalLiked || 0})
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TipDetails;
