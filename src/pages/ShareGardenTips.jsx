import React, { useContext, useState } from 'react';
import Swal from 'sweetalert2';
import { AuthContext } from '../provider/AuthProvider';

const ShareGardenTips = () => {
  const { user } = useContext(AuthContext);  

  const [formData, setFormData] = useState({
    title: '',
    plantType: '',
    difficulty: '',
    description: '',
    imageUrl: '',
    category: '',
    availability: ''
  });

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const tipData = {
      ...formData,
      totalLiked: 0,
      userName: user.displayName,
      userEmail: user.email,
      createdAt: new Date()
    };

    try {
      const response = await fetch('https://gardening-server-side.vercel.app/api/tips', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(tipData)
      });

      const data = await response.json();

      if (data.insertedId) {
        Swal.fire({
          icon: 'success',
          title: '🌿 Tip Shared!',
          text: 'Thanks for contributing to the community!',
          confirmButtonColor: '#38a169'
        });

        // Reset form data and input values
        setFormData({
          title: '',
          plantType: '',
          difficulty: '',
          description: '',
          imageUrl: '',
          category: '',
          availability: ''
        });
      } else {
        Swal.fire({
          icon: 'error',
          title: 'Failed!',
          text: 'Could not save tip.',
          confirmButtonColor: '#e53e3e'
        });
      }

    } catch (err) {
      console.error(err);
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: 'Something went wrong.',
        confirmButtonColor: '#e53e3e'
      });
    }
  };

  return (
    <div
      className="min-h-screen bg-cover bg-center bg-no-repeat flex items-center justify-center px-4 pb-12 pt-5"
      style={{
        backgroundImage: "url('https://t4.ftcdn.net/jpg/11/57/17/53/360_F_1157175317_IlVqxqovY5XrPpVpkVFiN4p2hcb87lpw.jpg')"
      }}
    >
      <div className="bg-white/90 shadow-lg rounded-lg p-8 max-w-2xl w-full backdrop-blur-md">
        <h2 className="text-3xl font-bold text-green-800 mb-6 text-center">➕ Share a Garden Tip</h2>
        <form onSubmit={handleSubmit} className="space-y-4 text-green-900">
          <input
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Title"
            required
            className="input input-bordered w-full"
          />
          <input
            name="plantType"
            value={formData.plantType}
            onChange={handleChange}
            placeholder="Plant Type / Topic"
            required
            className="input input-bordered w-full"
          />

          <select
            name="difficulty"
            value={formData.difficulty}
            onChange={handleChange}
            required
            className="select select-bordered w-full"
          >
            <option value="">Difficulty Level</option>
            <option>Easy</option>
            <option>Medium</option>
            <option>Hard</option>
          </select>

          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Description..."
            required
            className="textarea textarea-bordered w-full"
          />
          <input
            name="imageUrl"
            value={formData.imageUrl}
            onChange={handleChange}
            placeholder="Image URL"
            required
            className="input input-bordered w-full"
          />

          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
            required
            className="select select-bordered w-full"
          >
            <option value="">Category</option>
            <option>Composting</option>
            <option>Plant Care</option>
            <option>Vertical Gardening</option>
          </select>

          <select
            name="availability"
            value={formData.availability}
            onChange={handleChange}
            required
            className="select select-bordered w-full"
          >
            <option value="">Availability</option>
            <option>Public</option>
            <option>Hidden</option>
          </select>

          <div className="grid grid-cols-2 gap-4">
            <input value={user.displayName} disabled className="input input-bordered bg-gray-100 w-full" />
            <input value={user.email} disabled className="input input-bordered bg-gray-100 w-full" />
          </div>

          <button type="submit" className="btn bg-green-600 hover:bg-green-700 text-white w-full">
            Submit Tip
          </button>
        </form>
      </div>
    </div>
  );
};

export default ShareGardenTips;
