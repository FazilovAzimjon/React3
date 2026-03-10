import React from 'react'

const Sectiondiv3 = ({ name, about, text, img, img1, img2, img3 }) => {
  return (
    <div>
      <div className='flex lg:flex-row flex-col items-center justify-between mt-15'>
        <div className='flex flex-col gap-5'>
          <p className='text-[30px] font-[500] text-[#0E9E2F]'>{name}</p>
          <p className='text-[16px] font-[400] text-[#92938F] w-[370px]'>{about}</p>
          <p className='text-[16px] font-[400] text-[#92938F] w-[370px]'  >{text}</p>
        </div>
        <img src={img} alt="" className='lg:m-0 mt-10' />
      </div>
      <div className='flex lg:flex-row flex-col gap-10 items-center justify-between mt-10 lg:mt-15'>
        <img src={img1} alt="" className='lg:w-[401px] w-full w-[186px] ' />
        <img src={img2} alt="" className='lg:w-[401px] w-full w-[186px] ' />
        <img src={img3} alt="" className='lg:w-[401px] w-full w-[186px] ' />
      </div>
    </div>
  )
}

export default Sectiondiv3
