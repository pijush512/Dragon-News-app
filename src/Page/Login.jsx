import React, { use, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import { AuthContext } from '../Provider/AuthProvider';

const Login = () => {
  const [error, setError] = useState("");
  const { signIn } = use(AuthContext);
  const location = useLocation();
  const navigate = useNavigate();


  const handleLogin = (event) => {
    event.preventDefault();
    const email = event.target.email.value;
    const password = event.target.password.value;
    // console.log(name, password)
    signIn(email, password)
      .then((result) => {
        const user = result.user;
        alert(user);
        navigate(`${location.state
          ? location.state
          : "/"
          }`);
      })
      .catch((error) => {
        const errorMessage = error.message;
        // alert(errorMessage);
        setError(errorMessage);
      })
  }

  return (
    <div className="hero bg-base-200 min-h-screen">
      <div className="hero-content flex-col">
        <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
          <form onSubmit={handleLogin} className="card-body">
            <h1 className="text-3xl font-bold py-5">Login your account</h1>
            <fieldset className="fieldset">
              {/* Email */}
              <label className="label">Email</label>
              <input required name="email" type=" email" className="input" placeholder="Email" />
              {/* Password */}
              <label className="label">Password</label>
              <input required name="password" type="password" className="input" placeholder="Password" />
              {
                error && <p className='text-red-500 text-xs'>{error}</p>
              }
              <div><a className="link link-hover">Forgot password?</a></div>
              <button type="submit" className="btn btn-neutral mt-4">Login</button>
            </fieldset>
            <p className='pt-4 font-semibold text-center'>Dont’t Have An Account ? <Link className='text-secondary' to="/auth/register"> Register</Link></p>
          </form>
        </div>
      </div>
    </div >
  );
};

export default Login;