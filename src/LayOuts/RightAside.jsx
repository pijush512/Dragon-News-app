import React from 'react';
import SocialLogin from './SocialLogin/SocialLogin';
import FindUs from './FindUs/FindUs';
import Qzon from './Qzon/Qzon';

const RightAside = () => {
  return (
    <div className='space-y-8'>
      <SocialLogin></SocialLogin>
      <FindUs></FindUs>
      <Qzon></Qzon>
    </div>
  );
};

export default RightAside;