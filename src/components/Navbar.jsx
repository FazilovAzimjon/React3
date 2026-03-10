import React from 'react'

const Navbar = ({ img, name, text, about, neww, kontact, number, phone, langues }) => {
    return (
        <div className='lg:w-350 w-[90%] m-auto  text-[white] pb-30 lg:pb-60 flex justify-between items-center '>
            <div className='flex gap-10 items-center'>
                <img src={img} alt="" />
                <p className='text-[12px] font-[500]'>{name}</p>
                <p className='text-[12px] lg:block hidden font-[500]'>{text}</p>
                <p className='text-[12px] lg:block hidden font-[500]'>{about}</p>
                <p className='text-[12px] lg:block hidden font-[500]'>{neww}</p>
                <p className='text-[12px] lg:block hidden font-[500]'>{kontact}</p>
            </div>
            <div className='flex gap-10'>
                <p className='text-[12px] lg:block hidden font-[500]'>{number}</p>
                <p className='text-[12px] lg:block hidden font-[500]'>{phone}</p>
                <p className='text-[12px] lg:block hidden font-[500]'>{langues}</p>
            </div>
        </div>
    )
}

export default Navbar
