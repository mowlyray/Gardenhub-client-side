import React from 'react';
import facebookimg from '../assets/facebook.png'
import githubimg from '../assets/github.png'
import linkdinimg from '../assets//linkedIn.png'


const Footer = () => {
    return (
        <footer className="bg-gradient-to-r  from-green-900 via-green-800 to-green-700 text-green-100 px-6 py-12 ">
      <div className="w-[90%] mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">

        {/*  Contact Info */}
        <div className='space-y-3'>
          <h3 className="text-lg font-bold mb-4 border-b border-green-500 pb-1">📞 Contact</h3>
          <p className="text-sm">✉️ support@gardenhub.com</p>
          <p className="text-sm">📞 +880 1234-567890</p>
          <p className="text-sm">📍 Green Lane, Dhaka, Bangladesh</p>
        </div>

        {/*  Legal Section */}
        <div>
          <h3 className="text-lg font-bold mb-4 border-b border-green-500 pb-1">📄 Terms & Policies</h3>
          <ul className="space-y-3 text-sm">
            <li><a href="#" className="hover:text-lime-300 transition">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-lime-300 transition">Terms & Conditions</a></li>
            <li><a href="#" className="hover:text-lime-300 transition">Cookies Policy</a></li>
          </ul>
        </div>

        {/*  Social Media */}
        <div>
          <h3 className="text-lg font-bold mb-4 border-b border-green-500 pb-1">🌐 Follow</h3>
          <div className="flex gap-5 text-2xl">
            <ul className="mt-[32px] flex justify-center items-center gap-[24px]">
          <li><a href="https://www.facebook.com/share/1A6M4g7MFw/"><img src={facebookimg} alt="" className="w-[30px] bg-green-500 rounded-full"/></a></li>
           <li><a href="https://github.com/mowlyray"><img src={githubimg} alt="" className="w-[30px] bg-green-600 rounded-full"/></a></li>
           <li><a href="https://www.linkedin.com/in/mowly-ray-700686267/"><img src={linkdinimg} alt="" className="w-[30px] "/></a></li>
          </ul>
          </div>
        </div>
      </div>

      {/* Bottom Note */}
      <div className="text-center text-xs text-green-200 mt-12">
        © {new Date().getFullYear()} <span className="font-semibold text-green-100">GardenHub</span>. All rights reserved.
      </div>
    </footer>
    );
};

export default Footer;