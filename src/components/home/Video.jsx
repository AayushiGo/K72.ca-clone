import React from 'react'
import BgVideo from '../home/assets/83c745cf.mp4'

const Video = () => {
  return (
    <div className='h-full w-full'>
      <video className='w-full h-full object-cover' autoPlay muted loop src={BgVideo}></video>
    </div>
  )
}

export default Video