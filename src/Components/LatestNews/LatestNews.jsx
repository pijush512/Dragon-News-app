import React from 'react';
import Marquee from 'react-fast-marquee';

const LatestNews = () => {
  return (
    <div className='flex items-center gap-3 bg-base-200 p-3'>
      <p className='text-base-100 bg-secondary px-3 py-2'>Latest</p>
      <Marquee className='flex gap-5' pauseOnHover={true}>
        <p className='font-bold'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Illo fugit officiis, </p>
        <p className='font-bold'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Illo fugit officiis, nihil numquam reiciendis dolores ab maiores id veritatis quo!</p>
        <p className='font-bold'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Illo fugit officiis, nihil numquam reiciendis dolores ab maiores id veritatis quo!</p>
      </Marquee>

    </div >
  );
};

export default LatestNews;