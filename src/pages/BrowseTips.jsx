import React, { useEffect, useState } from 'react';

import Loading from './Loading';
import { Link } from 'react-router';

const BrowseTips = () => {
  const [tips, setTips] = useState([]);
  const [filter, setFilter] = useState('All');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('https://gardening-server-side.vercel.app/api/tips/public')
      .then(res => res.json())
      .then(data => {
        setTips(data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Error loading tips:', err);
        setLoading(false);
      });
  }, []);

  const filteredTips = filter === 'All'
    ? tips
    : tips.filter(tip => tip.difficulty === filter);

  if (loading) return <Loading />;

  return (
    <div className="min-h-screen bg-gradient-to-r from-green-100  to-green-100 py-12 px-4">
      <div className="max-w-6xl mx-auto mb-16">
        <h2 className="text-3xl font-bold mb-2 text-green-700 text-center">
          🌿Browse Garden Tips
        </h2>

        {/* Filter */}
        <div className="mb-8 flex justify-end">
          <select
            className="select select-bordered w-52"
            value={filter}
            onChange={e => setFilter(e.target.value)}
          >
            <option value="All">All Difficulty</option>
            <option value="Easy">Easy</option>
            <option value="Medium">Medium</option>
            <option value="Hard">Hard</option>
          </select>
        </div>

        {/* Table */}
        <div className="overflow-x-auto bg-white rounded-lg shadow-md">
          <table className="table w-full">
            <thead className="bg-green-600 text-white">
              <tr>
                <th className="border border-green-200 px-4 py-3">#</th>
                <th className="border border-green-200 px-4 py-3">Image</th>
                <th className="border border-green-200 px-4 py-3">Title</th>
                <th className="border border-green-200 px-4 py-3">Category</th>
                <th className="border border-green-200 px-4 py-3">Difficulty</th>
                <th className="border border-green-200 px-4 py-3">Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredTips.map((tip, index) => (
                <tr key={tip._id} className="hover:bg-green-50">
                  <td className="border border-green-300 px-4 py-3 text-center">{index + 1}</td>
                  <td className="border border-green-300 px-4 py-3">
                    <img src={tip.imageUrl} alt="tip" className="w-14 h-14 rounded object-cover" />
                  </td>
                  <td className="border border-green-300 px-4 py-3">{tip.title}</td>
                  <td className="border border-green-300 px-4 py-3">{tip.category}</td>
                  <td className="border border-green-300 px-4 py-3">{tip.difficulty}</td>
                  <td className="border border-green-300 px-4 py-3">
                    <Link to={`/tips/${tip._id}`}>
                      <button className="btn btn-sm bg-green-600 text-white hover:bg-green-700">
                        👁 See More
                      </button>
                    </Link>
                  </td>
                </tr>
              ))}
              {filteredTips.length === 0 && (
                <tr>
                  <td colSpan="6" className="text-center text-gray-500 py-6">
                    No tips found for this difficulty.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default BrowseTips;
