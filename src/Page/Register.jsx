import React, { use, useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router';
import { AuthContext } from '../Provider/AuthProvider';

const Register = () => {
  const { creatUser, setUser, updateUser } = use(AuthContext);
  const [nameError, setNameError] = useState("");
  const navigate = useNavigate();


  const handleRegister = (event) => {
    event.preventDefault();
    const name = event.target.name.value;
    if (name.length < 5) {
      setNameError("Name should be more then 5 characters.")
      return;
    }
    else {
      setNameError("");
    }

    const photo = event.target.photo.value;
    const email = event.target.email.value;
    const password = event.target.password.value;
    console.log(name, photo, email, password)
    creatUser(email, password)
      .then(result => {
        const user = result.user;
        // console.log(user);
        updateUser({ displayName: name, photoUrl: photo })
          .then(() => {
            setUser({ ...user, displayName: name, photoUrl: photo });

            navigate("/");
          })

      })
      .catch(error => {
        console.log(error);
        setUser(user);
      })

  }

  return (
    <div className="hero bg-base-200 min-h-screen">
      <div className="hero-content flex-col">
        <form onSubmit={handleRegister} className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
          <div className="card-body">
            <h1 className="text-2xl font-bold py-5">Register your account</h1>
            <fieldset className="fieldset">
              {/* name */}
              <label className="label">Name</label>
              <input name="name" required type=" text" className="input" placeholder="Your Name" />
              {
                nameError && <p className='text-xs text-error'>{nameError}</p>
              }

              {/* Photo Url */}
              <label className="label">Photo Url</label>
              <input name="photo" required type=" text" className="input" placeholder="Photo Url" />

              {/* Email */}
              <label className="label">Email</label>
              <input name="email" required type="email" className="input" placeholder="Email" />

              {/* Password */}
              <label className="label">Password</label>
              <input name="password" required type="password" className="input" placeholder="Password" />

              {/* Button */}
              <button type="submit" className="btn btn-neutral mt-4">Register</button>
            </fieldset>
            <p className='pt-4 font-semibold text-center'>Allready Have An Account ? <Link className='text-secondary' to="/auth/login"> Login</Link></p>
          </div>
        </form>
      </div>
    </div >
  );
};

export default Register;