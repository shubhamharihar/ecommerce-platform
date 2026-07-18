import React, { useRef } from 'react'
import Card from './Card'
import LeftScroll from './LeftScroll'
import RightScroll from './RightScroll'
import { motion } from 'framer-motion'

const Beauty = () => {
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
            name: "Vitamin C Face Serum",
            image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=500&auto=format&fit=crop",
        },
        {
            id: 2,
            name: "Hydrating Face Wash",
            image: "https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=500&auto=format&fit=crop",
        },
        {
            id: 3,
            name: "Matte Lipstick",
            image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=500&auto=format&fit=crop",
        },
        {
            id: 4,
            name: "Sunscreen SPF 50",
            image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=500&auto=format&fit=crop",
        },
        {
            id: 5,
            name: "Hair Dryer",
            image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=500&auto=format&fit=crop",
        },
        {
            id: 6,
            name: "Body Lotion",
            image: "https://images.unsplash.com/photo-1617897903246-719242758050?w=500&auto=format&fit=crop",
        },
        {
            id: 7,
            name: "Perfume",
            image: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=500&auto=format&fit=crop",
        },
        {
            id: 8,
            name: "Makeup Brush Set",
            image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=500&auto=format&fit=crop",
        },
    ];

    return (
        <div className='h-[85vh] bg-amber-50'>
            <div className='flex justify-between'>
                <div className='pt-23 pl-29 pb-10 text-3xl font-bold'>Beauty & Personal care</div>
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

export default Beauty
