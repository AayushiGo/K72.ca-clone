import React from 'react'
import Video from './Video'

const HomeTopTxt = () => {
  return (
    <div className='font-[Lau-300] text-center pt-2 '>
      <div className='text-[9.5vw] uppercase leading-[8.9vw]'>L'étincelle</div>
      <div className='text-[9.5vw] uppercase leading-[8.9vw] flex items-center justify-center'>qui<div className='h-[7vw] w-[17vw] rounded-full overflow-hidden mb-4'><Video></Video></div>génère</div>
      <div className='text-[9.5vw] uppercase leading-[8.9vw]'>la créativité</div>
    </div>
  )
}

export default HomeTopTxt