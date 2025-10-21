import React from 'react';
import { CiBookmark, CiRead, CiShare2 } from 'react-icons/ci';
import { FaStar } from 'react-icons/fa';
import { MdContentCopy } from 'react-icons/md';
import { Link } from 'react-router';

const NewsCard = ({ news }) => {
  const formattedDate = new Date(
    news.author.published_date)
    .toLocaleDateString();

  return (
    <div>
      <div className="card bg-base-100  shadow-sm">
        <div className='flex justify-between items-center  gap-2 bg-base-200 p-2'>
          <div className='flex  gap-2 p-2'>
            <img
              className='w-12 h-12 rounded-full object-cover'
              src={news.author.img} alt="" />
            <div>
              <p className='font-bold'>{news.author.name}</p>
              <p className=''>{formattedDate}</p>
            </div>
          </div>
          <div className='flex gap-5'>
            <CiBookmark size={24} />
            <CiShare2 size={24} />
          </div>
        </div>
        <div className='px-2 py-3'>
          <h3 className='font-bold text-xl text-accent'>{news.title}</h3>
        </div>
        <figure>
          <img
            className='px-2 py-3'
            src={news.image_url}
            alt="" />
        </figure>
        <div className="card-body">
          {/* <p className='text-accent'>{news.details}</p> */}
          <div className='text-accent px-4'>
            {news.details.length > 200 ? (
              <>
                {news.details.slice(0, 200)}...
                <Link to={`/news-details/${news.id}`}
                  className='                
                  font-semibold 
                  cursor-pointer
                  hover:underline'>
                  Read more</Link>
              </>
            ) : (
              news.details
            )}
          </div>

          <div className="card-actions justify-between">
            <div className="flex items-center gap-2 text-accent">
              <FaStar size={20} className="text-yellow-500" />
              <FaStar size={20} className="text-yellow-500" />
              <FaStar size={20} className="text-yellow-500" />
              <FaStar size={20} className="text-yellow-500" />
              <FaStar size={20} className="text-yellow-500" />
              {news.rating.number}</div>

            <div className="flex items-center gap-2">
              <CiRead size={24} />{news.total_view}</div >
          </div>
        </div>
      </div>

    </div>
  );
};

export default NewsCard;