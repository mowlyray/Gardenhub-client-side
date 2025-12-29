import React, { useContext, useEffect, useState } from 'react';
import { Link } from 'react-router';

import Swal from 'sweetalert2';
import { AuthContext } from '../provider/AuthProvider';

const MyTips = () => {
  const { user } = useContext(AuthContext);  
  const [tips, setTips] = useState([]);

  useEffect(() => {
    if (user?.email) {
    fetch(`https://gardening-server-side.vercel.app/api/tips`)
      .then(res => res.json())
      .then(data => {
        const matchData=data.filter((item)=>item.userEmail===user.email)
        setTips(matchData)
        console.log(matchData)
      });
  }
  }, [user]);

  const handleDelete = (id) => {
    Swal.fire({
      title: 'Are you sure?',
      text: 'This will permanently delete your tip.',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'Yes, delete it!'
    }).then(result => {
      if (result.isConfirmed) {
        fetch(`https://gardening-server-side.vercel.app/api/tips/${id}`, {
          method: 'DELETE'
        })
          .then(res => res.json())
          .then(() => {
            Swal.fire('Deleted!', 'Your tip has been removed.', 'success');
            setTips(prev => prev.filter(t => t._id !== id));
          });
      }
    });
  };

  return (
    <div className="max-w-6xl mx-auto mt-12 px-4 mb-24">
      <h2 className="text-3xl font-bold text-center text-green-700 mb-6">
        My Garden Tips🌿
      </h2>

      <div className="overflow-x-auto bg-white shadow-lg rounded-lg">
        <table className="min-w-full table-auto text-sm">
          <thead className="bg-green-600 text-white text-left">
            <tr>
              <th className="py-3 px-4">#</th>
              <th className="py-3 px-4">Title</th>
              <th className="py-3 px-4">Category</th>
              <th className="py-3 px-4">Status</th>
              <th className="py-3 px-4">Actions</th>
            </tr>
          </thead>
          <tbody className="text-green-900">
            {tips.map((tip, index) => (
              <tr key={tip._id} className="border-t hover:bg-green-50">
                <td className="py-3 px-4">{index + 1}</td>
                <td className="py-3 px-4 font-medium">{tip.title}</td>
                <td className="py-3 px-4">{tip.category}</td>
                <td className="py-3 px-4">
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-semibold ${
                      tip.availability === 'Public'
                        ? 'bg-green-100 text-green-700'
                        : 'bg-yellow-100 text-yellow-700'
                    }`}
                  >
                    {tip.availability}
                  </span>
                </td>
                <td className="py-3 px-4">
                  <div className="flex gap-2">
                    <Link to={`/update-tip/${tip._id}`}>
                      <button className="px-3 py-1 text-sm rounded bg-green-600 hover:bg-green-700 text-white transition">
                        ✏ Update
                      </button>
                    </Link>
                    <button
                      onClick={() => handleDelete(tip._id)}
                      className="px-3 py-1 text-sm rounded bg-red-500 hover:bg-red-700 text-white transition"
                    >
                      🗑 Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {tips.length === 0 && (
              <tr>
                <td colSpan="5" className="text-center text-gray-500 py-6">
                  You haven’t shared any tips yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MyTips;
