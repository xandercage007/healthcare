import React from 'react'
export default function CardItem({image}) {
  return (
    <div className='bg-[--background-page] w-full max-w-40 h-40 rounded-[1.5rem]'>
        <img src={image} className='grayscale hover:grayscale-0 transition hover:transition hover:duration-200' />
    </div>
  )
}
