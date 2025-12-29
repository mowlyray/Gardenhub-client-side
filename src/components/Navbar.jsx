import React, { use, useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router';
import logoimage from '../assets/logo.png'
import { AuthContext } from '../provider/AuthProvider';
import { toast } from 'react-toastify';
import { Tooltip } from 'react-tooltip';


const Navbar = () => {

  const {user,logOut} = use(AuthContext);

  const handleLogOut = () => {
    console.log("user trying to LogOut");
    logOut()
      .then(() => {
        toast.success(" Logged Out successfully");
      })
      .catch((error) => {
        console.log(error);
      });
  };

  //darkmode
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');

 
  useEffect(() => {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem('theme', theme);
 }, [theme]);

  const toggleTheme = () => {
  setTheme(prevTheme => (prevTheme === 'light' ? 'dark' : 'light'));
  };

    return (
        <div className="navbar bg-[#E8F5E9] text-green-900 shadow-sm border-b border-green-300">
      {/* Left: Logo */}
      <div className="navbar-start">
        <div className="dropdown lg:hidden">
          <label tabIndex={0} className="btn btn-ghost">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none"
              viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round"
              strokeLinejoin="round" strokeWidth="2"
              d="M4 6h16M4 12h16M4 18h16" /></svg>
          </label>

          {/* Mobile Dropdown Menu */}
          <ul tabIndex={0} className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-base-100 rounded-box w-52">

            <li><NavLink to="/" className="hover:text-green-700 " style={({ isActive }) => isActive ? { borderBottom: '2px solid #388E3C' } : {}}>Home</NavLink></li>
            
            <li><NavLink to="/exploregardeners" className="hover:text-green-700" style={({ isActive }) => isActive ? { borderBottom: '2px solid #388E3C' } : {}}>Explore Gardeners</NavLink></li>

            <li><NavLink to="/browsetips" className="hover:text-green-700" style={({ isActive }) => isActive ? { borderBottom: '2px solid #388E3C' } : {}}>Browse Tips</NavLink></li>

            <li><NavLink to="/sharegardentips" className="hover:text-green-700" style={({ isActive }) => isActive ? { borderBottom: '2px solid #388E3C' } : {}}> Share a Garden Tip </NavLink></li>

            <li><NavLink to="/mytips" className="hover:text-green-700" style={({ isActive }) => isActive ? { borderBottom: '2px solid #388E3C' } : {}}> My Tips </NavLink></li>
          </ul>
        </div>

        <div>
      <img className=' lg:w-[48px] mr-9 lg:mr-0 lg:ml-16  ' src={logoimage} alt="logo" /> 
      </div>
       <Link to="/" className="text-2xl  lg:ml-8 lg:p-4 font-bold font-heading">Garden<span className="text-green-600">Hub</span>
       </Link>

      </div>

      {/* Center: Navigation Links */}
      <div className="navbar-center hidden lg:flex gap-4">
        <ul className="menu menu-horizontal px-1 text-lg font-medium">
          <li>
            <NavLink
              to="/"
              className="hover:text-green-700"
              style={({ isActive }) => isActive ? { borderBottom: '2px solid #388E3C' } : {}} >

              Home
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/exploregardeners"
              className="hover:text-green-700"
              style={({ isActive }) => isActive ? { borderBottom: '2px solid #388E3C' } : {}}
            >
              Explore Gardeners
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/browsetips"
              className="hover:text-green-700"
              style={({ isActive }) => isActive ? { borderBottom: '2px solid #388E3C' } : {}}
            >
              Browse Tips
            </NavLink>
          </li>

          {user && (
            <>
      <li>
        <NavLink
        to="/sharegardentips"
         className="hover:text-green-700"
        style={({ isActive }) => isActive ? { borderBottom: '2px solid #388E3C' } : {}} >
        Share a Garden Tip
      </NavLink>
    </li>

    <li>
      <NavLink
        to="/mytips"
        className="hover:text-green-700"
        style={({ isActive }) => isActive ? { borderBottom: '2px solid #388E3C' } : {}}
      >
        My Tips
      </NavLink>
    </li>
   </>
  )}

        </ul>
      </div>

      <button onClick={toggleTheme} className="btn mr-2 lg:mr-0 ml-2 lg:ml-5 mt-1 bg-">
        {theme === 'light' ? '🌙 Dark' : '☀ Light'}
      </button>
  
      <div className="navbar-end pr">


       <div className="" >
       <img
          className="w-10  pt-2 rounded-full mr-2 "
          src={`${user ? user.photoURL : ''}`}
          alt=""
          data-tooltip-id='my-tooltip' data-tooltip-content={user && user.displayName}
        />
        <Tooltip className='' id='my-tooltip'/>
      </div>
        {user ? (
          <button onClick={handleLogOut} className="btn lg:mr-14 lg:p-6 lg:text-lg font-medium bg-green-600 hover:bg-green-700 text-white rounded-full">
            LogOut
          </button>
        ) : (
          <Link to="/auth/login" className="btn text-lg font-medium bg-green-600 hover:bg-green-700 text-white rounded-full p-6 mr-14">
          Login
        </Link>
        )}
        
      </div>
    </div>
 
 );
};

export default Navbar;