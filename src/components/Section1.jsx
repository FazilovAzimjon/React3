import React from 'react'

const Section1 = ({ name, about, button }) => {
    return (
        <div className='flex flex-col text-[white] w-[90%] lg:w-350 m-auto gap-10'>
            <p className='lg:text-[60px] text-[28px] font-[500] w-[335px] lg:w-200'>{name}</p>
            <p className='lg:text-[18px] text-[16px]  font-[400] text-[#D2D2D2] w-[300px] lg:w-150'> {about}</p>
            <button className='px-5 py-3 bg-[#0E9E2F] text-[14px] font-[500] w-full lg:w-fit'>{button}</button>
        </div>
    )
}

export default Section1
