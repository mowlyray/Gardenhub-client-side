import React, { useState } from 'react';
import { FaChevronDown } from 'react-icons/fa';

const FrequentlyAskedQuestion = () => {

  const [activeIndex, setActiveIndex] = useState(null);

  const toggle = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  const faqs = [
    {
      question: 'How often should I water my plants?',
      answer: 'It depends on the plant type, but most indoor plants prefer watering once every 5–7 days. Always check the soil moisture before watering.'
    },
    {
      question: 'What is the best composting method for small spaces?',
      answer: 'For small spaces, use kitchen compost bins or vertical composting systems. Layer green (wet) and brown (dry) waste for balance.'
    },
    {
      question: 'Which plants grow well indoors with low sunlight?',
      answer: 'Snake plants, pothos, peace lilies, and ZZ plants are great low-light indoor plants.'
    },
    {
      question: 'How can I keep pests away naturally?',
      answer: 'Use neem oil spray or soapy water, and regularly check under leaves. Companion planting also helps keep bugs away.'
    }
  ];

    return (
        <div className="bg-green-50 py-24 px-4">
      <h2 className="text-4xl font-bold text-center text-green-700 mb-12">Frequently Asked Questions</h2>
      <div className="max-w-4xl mx-auto mb-12 space-y-6">
        {faqs.map((faq, index) => (
          <div
            key={index}
            className="bg-white rounded-lg shadow-md p-4 transition-all duration-200"
          >
            <button
              onClick={() => toggle(index)}
              className="w-full flex justify-between items-center text-left text-green-800 font-medium text-lg"
            >
              {faq.question}
              <FaChevronDown
                className={`transition-transform duration-200 ${
                  activeIndex === index ? 'rotate-180' : ''
                }`}
              />
            </button>
            {activeIndex === index && (
              <p className="mt-3 text-green-900 text-sm">{faq.answer}</p>
            )}
          </div>
        ))}
      </div>
    </div>
    );
};

export default FrequentlyAskedQuestion;