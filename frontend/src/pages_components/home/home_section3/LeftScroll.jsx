import React from 'react'

const LeftScroll = (props) => {
    return (
        <div ref={props.ref} onClick={props.sl}>
            <div className='mx-5 z-10 h-17 w-17 bg-white rounded-full flex shrink-0 justify-center items-center cursor-pointer shadow-[0_0_20px_rgba(0,0,0,0.15)]'>
                <img src="https://cdn-icons-png.flaticon.com/512/54/54321.png" alt="" className='h-7 w-7 opacity-65' />
            </div>
        </div>
    )
}

export default LeftScroll
