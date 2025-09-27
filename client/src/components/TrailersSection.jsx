
import React, { useState } from 'react';
import ReactPlayer from 'react-player';
import { dummyTrailers } from '../assets/show-assets/assets1.js';
import BlurCircle from './BlurCircle';
import { PlayCircleIcon } from 'lucide-react';

const TrailersSection = () => {
  const [currentTrailer, setCurrentTrailer] = useState(dummyTrailers[0]);
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <div className='px-6 md:px-16 lg:px-24 xl:px-44 py-20 overflow-hidden'>
      <p className='text-gray-300 font-medium text-lg text-center'>Trailers</p>

      <div className='relative mt-6 flex items-center'>
        <BlurCircle top='-100px' right='-100px' />
         {currentTrailer.videoUrl ?  (
            
       <div className='relative group-hover:not-hover:opacity-50 hover:-translate-y-1 ' >
                <img src={currentTrailer.image} width="720px" height="540px" className='ml-55 rounded-lg object-cover brightness-75'/>
        </div>

    ):(
    <ReactPlayer
      url={currentTrailer.videoUrl}
      playing={isPlaying}
      muted={true}
      controls={true}
      width="960px"
      height="540px"
    />)}
        
      </div>
      <div className='group grid grid-cols-4 gap-4 md:gap-8 mt-8  max-w-3xl mx-auto'>
        {dummyTrailers.map((trailer)=>(
            <div className='relative group-hover:not-hover:opacity-50 hover:-translate-y-1 duration-300 
            transition max-md:h-60 md:max-h-60 cursor-pointer' 
            onClick={()=>setCurrentTrailer(trailer)}>
                <img src={trailer.image} className='rounded-lg w-full h-full object-cover brightness-75'/>
                <PlayCircleIcon strokeWidth={1.6} className='absolute top-1/2 left-1/2 w-5 md:w-8 h-5 md:h-12 transform -translate-x-1/2 -translate-y-1/2'/>
            </div>
        ))}
      </div>
    </div>
  );
};

export default TrailersSection;
