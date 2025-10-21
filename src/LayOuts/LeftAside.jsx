import React, { Suspense } from 'react';
import Categoris from '../Components/Categoris/Categoris';

const LeftAside = () => {
  return (
    <div>
      <Suspense fallback={<span className="loading loading-spinner text-accent"></span>}>
        <Categoris></Categoris>
      </Suspense>
    </div >
  );
};

export default LeftAside;