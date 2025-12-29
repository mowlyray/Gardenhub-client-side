import React from 'react';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";

const Banner = () => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 200,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 1500,
    arrows: false,
  };

  const slides = [
    {
      title: "Spring Planting Festival",
      description:
        "Celebrate the arrival of spring by planting together. Learn, grow, and connect with fellow nature lovers.",
      image: "/images/banner-image1.jpg",
      buttonText: "Join Now",
    },
    {
      title: "Home Composting Workshop",
      description:
        "Discover easy techniques to turn kitchen scraps into gold for your garden. Free registration available now!",
      image: "/images/banner-image2.jpg",
      buttonText: "Register Free",
    },
    {
      title: "Balcony Garden Challenge",
      description:
        "Have a tiny garden? Show it off! Share your creativity and win exciting eco-friendly prizes.",
      image: "/images/banner-image3.jpg",
      buttonText: "Submit Your Entry",
    },
  ];

  return (
    <div className="w-full">
      <Slider {...settings}>
        {slides.map((slide, index) => (
          <div key={index} className="relative w-full h-[400px] md:h-[500px]">
            {/* Background Image */}
            <img
              src={slide.image}
              alt={slide.title}
              className="absolute inset-0 w-full h-full object-cover"
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-black/40 z-10"></div>

            {/* Centered Content */}
            <div className="relative z-20 flex items-center justify-center h-full text-center px-4">
              <div className="text-white max-w-2xl space-y-6">
                <h2 className="text-3xl md:text-5xl font-bold">{slide.title}</h2>
                <p className="text-lg md:text-xl">{slide.description}</p>
                <button className="mt-2 px-6 py-3 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-lg transition duration-300">
                  {slide.buttonText}
                </button>
              </div>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default Banner;