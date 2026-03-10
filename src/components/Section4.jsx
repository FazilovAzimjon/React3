import React from 'react'

const Section4 = ({img ,children}) => {
  return (
    <div className='w-350 m-auto lg:block hidden'>
      <img src={img} alt="" className='w-full mt-20'  />
      {children}
    </div>
  )
}

export default Section4
