import React, { useRef } from 'react'
import Card from '../home_section3/Card'
import LeftScroll from '../home_section3/LeftScroll'
import RightScroll from '../home_section3/RightScroll'
import { motion } from 'framer-motion'

const Electronics = () => {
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
            name: "Wireless Headphones",
            image:
                "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&h=800&fit=crop&crop=entropy&auto=format&q=80",
        },
        {
            id: 2,
            name: "Smart Watch",
            image:
                "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&h=800&fit=crop&crop=entropy&auto=format&q=80",
        },
        {
            id: 3,
            name: "DSLR Camera",
            image:
                "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600&h=800&fit=crop&crop=entropy&auto=format&q=80",
        },
        {
            id: 4,
            name: "Bluetooth Speaker",
            image:
                "https://images.unsplash.com/photo-1545454675-3531b543be5d?w=600&h=800&fit=crop&crop=entropy&auto=format&q=80",
        },
        {
            id: 5,
            name: "Gaming Laptop",
            image:
                "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600&h=800&fit=crop&crop=entropy&auto=format&q=80",
        },
        {
            id: 6,
            name: "Wireless Earbuds",
            image:
                "https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?w=600&h=800&fit=crop&crop=entropy&auto=format&q=80",
        },
        {
            id: 7,
            name: "Mechanical Keyboard",
            image:
                "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=600&h=800&fit=crop&crop=entropy&auto=format&q=80",
        },
        {
            id: 8,
            name: "Smartphone",
            image:
                "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&h=800&fit=crop&crop=entropy&auto=format&q=80",
        },
    ];
    return (
        <div className='h-[85vh] bg-amber-50'>
            <div className='flex justify-between'>
                <div className='pt-23 pl-29 pb-10 text-3xl font-bold'>Featured Electronics</div>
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

export default Electronics
