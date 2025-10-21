import React from 'react';
import { BsGithub, BsGoogle } from 'react-icons/bs';

const SocialLogin = () => {
  return (
    <div>
      <h2 className='font-bold mb-5'>Login With</h2>
      <div className='flex flex-col gap-5'>
        <button className='btn btn-outline btn-secondary w-full'><BsGoogle size={24} /> Login With Google</button>
        <button className='btn btn-outline btn-primary w-full'><BsGithub size={24} /> Login With GitHub</button>
      </div>
    </div>
  );
};

export default SocialLogin;