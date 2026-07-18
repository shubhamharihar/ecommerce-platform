import React, { useRef } from 'react'
import Card from '../home_section3/Card'
import LeftScroll from '../home_section3/LeftScroll'
import RightScroll from '../home_section3/RightScroll'
import { motion } from 'framer-motion'

const Kitchen = () => {
    const scrollRef = useRef(null)

    const scrollLeft = () => {
        scrollRef.current.scrollBy({
            left: -500,
            behaviour: "smooth"
        })
    }

    const scrollRight = () => {
        scrollRef.current.scrollBy({
            left: 500,
            behaviour: "smooth"
        })
    }

    const products = [
        {
            id: 1,
            name: "Air Fryer",
            image: "https://images.unsplash.com/photo-1674504866626-fe4f19f68564?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8YWlyZnJ5ZXJ8ZW58MHx8MHx8fDA%3D",
        },
        {
            id: 2,
            name: "Electric Kettle",
            image: "https://images.unsplash.com/photo-1570222094114-d054a817e56b?w=500&auto=format&fit=crop",
        },
        {
            id: 3,
            name: "Coffee Maker",
            image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=500&auto=format&fit=crop",
        },
        {
            id: 4,
            name: "Blender",
            image: "https://plus.unsplash.com/premium_photo-1718043036199-d98bef36af46?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8YmxlbmRlcnxlbnwwfHwwfHx8MA%3D%3D",
        },
        {
            id: 5,
            name: "Knife Set",
            image: "https://images.unsplash.com/photo-1593618998160-e34014e67546?w=500&auto=format&fit=crop",
        },
        {
            id: 6,
            name: "Non-Stick Frying Pan",
            image: "https://plus.unsplash.com/premium_photo-1670963025006-3b650025442c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8ZnJ5aW5nJTIwcGFufGVufDB8fDB8fHww",
        },
        {
            id: 7,
            name: "Toaster",
            image: "https://plus.unsplash.com/premium_photo-1718559007272-26a72b83fdcc?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8dG9hc3RlcnxlbnwwfHwwfHx8MA%3D%3D",
        },
        {
            id: 8,
            name: "Rice Cooker",
            image: "https://images.unsplash.com/photo-1544233726-9f1d2b27be8b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8cHJlc3N1cmUlMjBjb29rZXJ8ZW58MHx8MHx8fDA%3D",
        },
    ];

    return (
        <div className='h-[85vh] bg-amber-50'>
            <div className='flex justify-between'>
                <div className='pt-23 pl-29 pb-10 text-3xl font-bold'>Kitchen Accessories</div>
                <div className='flex items-center gap-2 pt-25 pr-29 pb-10 text-2xl font-semibold cursor-pointer group'>
                    <div>See all</div>
                    <span className='transition-all duration-200 group-hover:translate-x-3 text-3xl'>→</span>
                </div>
            </div>

            <div className='flex justify-between items-center'>
                <LeftScroll sl={scrollLeft} />

                <motion.div
                    initial={{ x: 500, opacity: 0 }}
                    whileInView={{ x: 0, opacity: 1 }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    viewport={{ once: true }}
                    className='flex flex-nowrap overflow-x-scroll no-scrollBar'
                >
                    <div ref={scrollRef}
                        className='flex flex-nowrap overflow-x-scroll scroll-smooth no-scrollBar gap-5 items-center'>
                        {
                            products.map((product) => {
                                return <Card
                                    key={product.id}
                                    name={product.name}
                                    image={product.image} />
                            })
                        }
                    </div>

                </motion.div>

                <RightScroll sr={scrollRight} />
            </div>
        </div>
    )
}

export default Kitchen
