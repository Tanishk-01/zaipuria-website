import React from 'react'

const Heading = (props) => {
    return (
        <div>
            <div className='w-fit mx-auto mb-5 md:mb-8'>
                <h2 className='md:text-5xl text-2xl font-bold text-zinc'><span className='text-[#7A0F2C]'>{props.highlight}</span> {props.heading} </h2>
                {/* <div className='md:w-34 w-20 h-1 bg-[#7A0F2C] md:mt-6 mt-3 ml-auto'></div> */}
            </div>
        </div>
    )
}

export default Heading
