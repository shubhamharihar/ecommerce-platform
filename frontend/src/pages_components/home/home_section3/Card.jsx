import React from 'react'

const Card = (props) => {

    return (
        <div>
            <div className='flex flex-col justify-center shrink-0 cursor-pointer'>
                <div className='p-2 border border-gray-400 rounded-2xl'>
                    <div 
                    className={`bg-cover bg-center h-100 w-75 rounded-2xl`}
                    style={{backgroundImage: `url(${props.image})`}}></div>
                </div>
                <div className='text-2xl font-semibold flex-nowrap flex justify-center my-3'>{props.name}</div>
            </div>
        </div>
    )
}

export default Card
