import React from 'react'

const Section2 = ({ name, about, children }) => {
    return (
        <div className='lg:w-350 w-[90%] m-auto mt-10'>
            <p className='lg:text-[40px] text-[28px] w-[205px] font-[700]'>{name}</p>
            <p className='text-[16px] font-[400] text-[#aea1a1] w-[300px] lg:w-[486px] mt-5' >{about}</p>
            <div className='flex justify-between  mt-10 gap-10 lg:gap-20 flex-wrap'>
                {children}
            </div>
        </div>

    )
}

export default Section2
