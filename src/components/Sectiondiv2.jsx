import React from 'react'

const Sectiondiv2 = ({ name, about, button, img }) => {
    return (
        <div className='w-[360px] p-7 bg-[#535353] h-[430px] flex flex-col gap-2 rounded-tr-[50px]'>
            <img src={img} alt="" />
            <p className='text-[24px] font-[400] text-[white]' >{name}</p>
            <p className='text-[16px] font-[400] text-[#aea1a1] w-[265px]'>{about}</p>
            <button className='px-5 py-3 text-[white] bg-[#0E9E2F] text-[14px] font-[500] w-full lg:w-fit'>{button}</button>
        </div>
    )
}

export default Sectiondiv2
