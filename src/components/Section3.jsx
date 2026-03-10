import React from 'react'

const Section3 = ({name, children }) => {
  return (
    <div className='lg:w-350 w-[90%] m-auto mt-20'>
      <p className='text-center text-[43px] text-[#494B44] font-[700]'>{name}</p>
      <div>
        {children}
      </div>
    </div>
  )
}

export default Section3
