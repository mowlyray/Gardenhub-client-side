import React, { use, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import { AuthContext } from '../provider/AuthProvider';
import { FaGoogle } from "react-icons/fa";
import { ToastContainer, toast } from 'react-toastify';

import MyLottie from '../components/MyLottie';

const Login = () => {
  const [error, setError] = useState("");
  const { signIn } = use(AuthContext);
  const { signInWithGoogle } = use(AuthContext)

 

  const location = useLocation();

   let x;

  if(location.state){
   x= location.state;
  }

  
  const navigate = useNavigate();

   const handleGoogleLogin = () => {
    signInWithGoogle()
    .then((result) => {
        console.log(result)
        toast("Google Login successful");
        navigate(location.state || '/')
    })
    .catch(err=> {
        console.log(err);
        toast.error("Google Sign-In Failed");
    })
  }

  const handleLogin =(e) =>{
    e.preventDefault();
    const form = e.target;
    const email = form.email.value;
    const password = form.password.value;
    console.log({ email, password });

    signIn(email, password)
      .then((result) => {
        const user = result.user;
        console.log(user);
        toast("Login successful");
        navigate(`${location.state ? location.state : "/"}`);
      })
      .catch((error) => {
        const errorCode = error.code;
        setError(errorCode);
        toast.error("Login failed "); 
      });
  }
    return (
       <div className='grid grid-cols-1 md:grid-cols-2'>
        <div>
          
         <MyLottie></MyLottie>
        </div>

         <div className='flex justify-center'>
            <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl py-5">
                <h2 className='font-semibold text-2xl text-center'>Login now!</h2>

      <form onSubmit={handleLogin} className="card-body">
        <fieldset className="fieldset">

          {/* email */}
          <label className="label">Email</label>
          <input name='email' type="email" className="input" placeholder="Email" required/>

          {/* password */}
          <label className="label">Password</label>
          <input name='password' type="password" className="input" placeholder="Password" required />
          {error && <p className="text-red-400 text-xs">{error}</p>}
          
          <button type='submit' className="btn btn-neutral mt-4">Login</button>

          <span className="text-center">OR</span>

          <button onClick={handleGoogleLogin}   className="btn"><FaGoogle /> Sign in with Google</button>
        
          <p className='font-semibold text-center pt-5'>Don't Have An Account? <Link className='text-secondary' state={x ? x : ""} to='/auth/register'>Register</Link>
          </p>
        </fieldset>
      </form>
        
    </div>
        </div>
        
       </div>
    );
};

export default Login;