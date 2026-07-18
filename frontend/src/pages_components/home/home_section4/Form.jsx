import React from 'react'

const Form = () => {
    return (
        <div className='text-xl flex justify-center pt-15 '>
            <form action="">
                <div className='flex justify-center font-bold text-2xl mb-15 mt-5'>Get in Touch</div>

                <div className='flex flex-col gap-10'>
                    <div className='flex flex-col gap-2'>
                        <span>Name</span>
                        <input type="text" className='px-1 text-lg outline-none border-b-2 border-black/50 w-100' />
                    </div>
                    <div className='flex flex-col gap-2'>
                        <span>E-Mail</span>
                        <input type="text" className='px-1 text-lg outline-none border-b-2 border-black/50 w-100' />
                    </div>
                    <div className='flex flex-col gap-2'>
                        <span>Message</span>
                        <input type="text" className='px-1 text-lg outline-none border-b-2 border-black/50 w-100' />
                    </div>
                </div>

                <div className='flex justify-center'><button className=' cursor-pointer my-5 flex justify-center py-3 px-8 bg-gray-700 text-white border border-black/50 rounded-2xl'>Submit</button></div>
            </form>
        </div>
    )
}

export default Form
