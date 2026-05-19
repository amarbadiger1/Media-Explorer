import React from 'react';
import { useSelector } from 'react-redux';

const GridBox = ({ item }) => {

  const activeTab = useSelector((state) => state.search.ActiveTab);

  return (

    <div className='w-80 bg-white rounded-xl overflow-hidden shadow-lg'>

      {
        activeTab === "Photos" ? (

          <img
            src={item.thumbnail || item.src}
            alt={item.title}
            className='w-full h-64 object-cover'
          />

        ) : (

          <video
            src={item.src}
            autoPlay
            loop
            muted
            className='w-full h-64 object-cover'
          />

        )
      }

      <div className='p-3'>

        <h2 className='font-semibold text-gray-800 line-clamp-1 capitalize'>
          {item.title}
        </h2>

        <a
          href={item.url}
          target='_blank'
          rel='noreferrer'
          className='text-blue-500 text-sm'
        >
          View
        </a>

      </div>

    </div>
  );
};

export default GridBox;