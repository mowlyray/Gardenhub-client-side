import React from 'react';
import { FaSeedling, FaRecycle, FaTools } from 'react-icons/fa';


const OurService = () => {

     const services = [
    {
      icon: <FaSeedling className="text-4xl text-green-600 mb-4" />,
      title: 'Planting Tips',
      description: 'Get personalized planting advice for every season, whether you have a garden, balcony, or indoor pots.'
    },
    {
      icon: <FaRecycle className="text-4xl text-green-600 mb-4" />,
      title: 'Composting Guide',
      description: 'Learn easy composting techniques to turn your kitchen waste into garden gold with our beginner guides.'
    },
    {
      icon: <FaTools className="text-4xl text-green-600 mb-4" />,
      title: 'Gardening Tools Help',
      description: 'Get the best use tips for your tools and learn how to maintain them for long-lasting performance.'
    }
  ];



    return (
        <div className="bg-green-100 py-16 px-4">
      <h2 className="text-4xl font-bold text-center text-green-700 mb-12">🌿Our Services</h2>
      <div className="max-w-4xl mx-auto grid gap-8 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {services.map((service, index) => (
          <div
            key={index}
            className="bg-green-200 hover:bg-green-100 rounded-lg p-6 text-center shadow-md transition-all duration-300 hover:shadow-xl border-t-4 border-b-4 border-green-600"
          >
            <div className='flex items-center justify-center mx-auto'>
              {service.icon}
            </div>
            
            <h3 className="text-xl font-semibold mb-2 text-green-800">{service.title}</h3>
            <p className="text-gray-700 text-sm">{service.description}</p>
          </div>
        ))}
      </div>
    </div>
    );
};

export default OurService;