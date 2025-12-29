import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router';

import Swal from 'sweetalert2';

const UpdateTip = () => {
  const { id } = useParams();
 
  const [formData, setFormData] = useState(null);

  useEffect(() => {
    fetch(`https://gardening-server-side.vercel.app/api/tips/${id}`)
      .then(res => res.json())
      .then(data => {
        setFormData(data);
        
      });
  }, [id]);

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleUpdate = async (e) => {
    e.preventDefault();

    try {
      const { _id, ...updateData } = formData;
      const response = await fetch(`https://gardening-server-side.vercel.app/api/tips/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updateData)
      });

      const result = await response.json();
      if (result.modifiedCount > 0) {
        Swal.fire({
          icon: 'success',
          title: 'Tip Updated!',
          text: 'Your tip has been successfully updated.',
          confirmButtonColor: '#38a169'
        });
       
      }
    } catch (err) {
      console.error(err);
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: 'Something went wrong while updating.',
        confirmButtonColor: '#e53e3e'
      });
    }
  };

  if (!formData) return <div className="text-center py-10">Loading...</div>;

  return (
    <div
      className="min-h-screen bg-cover bg-center bg-no-repeat flex items-center justify-center px-4 pb-12 pt-5"
      style={{
        backgroundImage: "url('https://t4.ftcdn.net/jpg/11/57/17/53/360_F_1157175317_IlVqxqovY5XrPpVpkVFiN4p2hcb87lpw.jpg')"
      }} >
      <div className="bg-white/90 shadow-lg rounded-lg p-8 max-w-2xl w-full backdrop-blur-md mb-20">
        <h2 className="text-3xl font-bold text-green-800 mb-6 text-center">✏️Update Garden Tip</h2>
        <form onSubmit={handleUpdate} className="space-y-4 text-green-900">
          <input
            name="title"
            value={formData.title}
            onChange={handleChange}
            required
            className="input input-bordered w-full"
            placeholder="Title"
          />
          <input
            name="plantType"
            value={formData.plantType}
            onChange={handleChange}
            required
            className="input input-bordered w-full"
            placeholder="Plant Type"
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
            required
            className="textarea textarea-bordered w-full"
            placeholder="Description"
          />
          <input
            name="imageUrl"
            value={formData.imageUrl}
            onChange={handleChange}
            required
            className="input input-bordered w-full"
            placeholder="Image URL"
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

          {/* Read-only user info */}
          <div className="grid grid-cols-2 gap-4">
            <input value={formData.userName} disabled className="input input-bordered bg-gray-100 w-full" />
            <input value={formData.userEmail} disabled className="input input-bordered bg-gray-100 w-full" />
          </div>

          <button type="submit" className="btn bg-green-600 hover:bg-green-700 text-white w-full">
            Update Tip
          </button>
        </form>
      </div>
    </div>
  );
};

export default UpdateTip;
