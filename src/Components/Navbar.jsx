import React, { use } from 'react';
import { Link, NavLink } from 'react-router';
import userIcon from '../assets/user.png'
import { AuthContext } from '../Provider/AuthProvider';
const Navbar = () => {
  const { user, lognOut } = use(AuthContext);
  const handleLogout = () => {
    lognOut()
      .then(() => {
        alert("Logged out Successfully");
      })
      .catch((error) => {
        console.log(error);
      })
  }

  return (
    <div className='flex justify-between items-center'>
      <div className=''>{user && user.email}</div>
      <div className='nav flex gap-8 text-accent'>
        <NavLink to='/'>Home</NavLink>
        <NavLink to='/about'>About</NavLink>
        <NavLink to='/career'>Career</NavLink>
      </div>
      <div className='login_btn flex items-center gap-2'>
        <img className='w-12 rounded-full border-1 p-1' src={`${user ? user.photoUrl : userIcon}`} alt="" />

        {
          user ?
            <Link onClick={handleLogout} className='btn btn-primary px-8'>Logout</Link>
            : <Link to="/auth/login" className='btn btn-primary px-8'>Login</Link>
        }

        {/* <Link to="/auth/login" className='btn btn-primary px-8'>Login</Link> */}
      </div>
    </div >


  );
};

export default Navbar;