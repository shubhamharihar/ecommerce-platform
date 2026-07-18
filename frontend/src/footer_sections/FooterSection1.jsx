import React from 'react'

const FooterSection1 = () => {

    const footerSections = [
        {
            id: 1,
            title: "Company",
            links: [
                {
                    id: 1,
                    name: "About Us",
                    href: "/about",
                },
                {
                    id: 2,
                    name: "Careers",
                    href: "/careers",
                },
                {
                    id: 3,
                    name: "Blog",
                    href: "/blog",
                },
                {
                    id: 4,
                    name: "Privacy Policy",
                    href: "/privacy",
                },
                {
                    id: 5,
                    name: "Terms & Conditions",
                    href: "/terms",
                },
            ],
        },
        {
            id: 2,
            title: "Customer Care",
            links: [
                {
                    id: 1,
                    name: "Contact Us",
                    href: "/contact",
                },
                {
                    id: 2,
                    name: "FAQs",
                    href: "/faqs",
                },
                {
                    id: 3,
                    name: "Shipping",
                    href: "/shipping",
                },
                {
                    id: 4,
                    name: "Returns",
                    href: "/returns",
                },
                {
                    id: 5,
                    name: "Track Order",
                    href: "/track-order",
                },
            ],
        },
        {
            id: 3,
            title: "Categories",
            links: [
                {
                    id: 1,
                    name: "Electronics",
                    href: "/category/electronics",
                },
                {
                    id: 2,
                    name: "Fashion",
                    href: "/category/fashion",
                },
                {
                    id: 3,
                    name: "Beauty",
                    href: "/category/beauty",
                },
                {
                    id: 4,
                    name: "Kitchen",
                    href: "/category/kitchen",
                },
                {
                    id: 5,
                    name: "More",
                    href: "/category",
                },
            ],
        },
        {
            id: 4,
            title: "Follow Us",
            links: [
                {
                    id: 1,
                    name: "Instagram",
                    href: "https://instagram.com",
                },
                {
                    id: 2,
                    name: "Facebook",
                    href: "https://facebook.com",
                },
                {
                    id: 3,
                    name: "X (Twitter)",
                    href: "https://x.com",
                },
                {
                    id: 4,
                    name: "LinkedIn",
                    href: "https://linkedin.com",
                },
                {
                    id: 5,
                    name: "YouTube",
                    href: "https://youtube.com",
                },
            ],
        },
    ];

    return (
        <div className='border-b border-gray-500 h-80 flex justify-center gap-40'>
            {
                footerSections.map((i, idx) => {
                    return <div key={idx} className='items-center mt-10'>
                        <span className='text-xl text-gray-200 font-semibold pb-2'>{i.title}</span>
                        <div className='flex text-lg flex-col text-gray-200 gap-1 mt-5'>
                            {
                                i.links.map((j) => {
                                    return <a key={j.id} href={`${j.href}`} target='_blank' className='w-fit'>{j.name}</a>
                                })
                            }
                        </div>
                    </div>
                })
            }


        </div>
    )
}

export default FooterSection1
