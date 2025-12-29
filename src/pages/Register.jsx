import React, { use, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import { AuthContext } from '../provider/AuthProvider';
import { FaGoogle } from "react-icons/fa";
import { toast, ToastContainer } from 'react-toastify';

const Register = () => {

  const {createUser, setUser,  updateUser} = use(AuthContext);
   const [nameError, setNameError] = useState("");
   const [passwordError, setPasswordError] = useState("");
   const { signInWithGoogle } = use(AuthContext);
   
   const navigate = useNavigate();
   const location = useLocation();

    const handleGoogleLogin = () => {
    signInWithGoogle()
    .then((result) => {
        console.log(result)
        toast.success("Google Login successful!");
        navigate(location.state || '/')
    })
    .catch(err=> {
        console.log(err)
    })
  }

  const handleRegister = (e) =>{

    e.preventDefault();
    console.log(e.target);
    const form = e.target;

    const name = form.name.value;

    // Name validation
    if (name.length < 5) {
      setNameError("Name should be more then 5 character");
      return;
    } else {
      setNameError("");
    }

    const photo = form.photo.value;
    const email = form.email.value;
    const password = form.password.value;

    // Password validation
    const uppercase = /[A-Z]/.test(password);
    const lowercase = /[a-z]/.test(password);
    const lengthCheck = password.length >= 6;

    if (!uppercase || !lowercase || !lengthCheck) {
      let msg = "❌ Password must contain:\n";
      if (!uppercase) msg += "• At least one uppercase letter\n";
      if (!lowercase) msg += "• At least one lowercase letter\n";
      if (!lengthCheck) msg += "• Minimum 6 characters";
      setPasswordError(msg);
      toast.error(" Password must have uppercase, lowercase & 6+ chars");
      return;
    } else {
      setPasswordError("");
    }
     // Create user
    createUser(email,password).then((result) => {
      const user=result.user;
       updateUser({ displayName: name, photoURL: photo })
      .then((result) => {
        console.log(result)
            setUser({ ...user, displayName: name, photoURL: photo });
           navigate(location.state || '/')
            toast.success("Login successful!");
          })
          .catch((error) => {
            console.log(error);
            setUser(user);
          });
    })
    .catch((error) => {
    // const errorCode = error.code;
    const errorMessage = error.message;
    toast.error(` Login failed: ${errorMessage}`);
  });
};
    return (
        <div className='flex justify-center min-h-screen items-center'>
            <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl py-5">
                <h2 className='font-semibold text-2xl text-center'>Register now!</h2>
      <form onSubmit={handleRegister} className="card-body">
        <fieldset className="fieldset">

              {/* name */}
          <label className="label">Name</label>
          <input name='name' type="text" className="input" placeholder="Name" required />

          {nameError && <p className="text-xs text-error">{nameError}</p>}

             {/* photo url*/}
          <label className="label">Photo URL</label>
          <input name='photo' type="text" className="input" placeholder="Photo URL" required />

            {/* email */}
          <label className="label">Email</label>
          <input name='email' type="email" className="input" placeholder="Email" required />

          {/* password */}
          <label className="label">Password</label>
          <input name='password' type="password" className="input" placeholder="Password" required />

          {passwordError && <p className="text-xs text-red-500 whitespace-pre-line">{passwordError}</p>}
          
          <button type="submit" className="btn btn-neutral mt-4">Register</button>

           <span className="text-center">OR</span>
          
           <button onClick={handleGoogleLogin}  className="btn"><FaGoogle /> Sign in with Google</button>
          

          <p className='font-semibold text-center pt-5'>Already Have An Account? <Link className='text-secondary' to='/auth/login'>LogIn</Link>
          </p>
        </fieldset>
      </form>
      
    </div>
        </div>
    );
};

export default Register;