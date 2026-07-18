import React from 'react'
import {
  Truck,
  RotateCcw,
  ShieldCheck,
  Headset,
} from "lucide-react";

const Services = () => {

  const trustFeatures = [
    [
      {
        id: 1,
        title: "Free Shipping",
        description: "Free shipping on orders over ₹999.",
        icon: Truck,
      },
      {
        id: 2,
        title: "Easy Returns",
        description: "30-day hassle-free return policy.",
        icon: RotateCcw,
      },
    ],
    [
      {
        id: 3,
        title: "Secure Payments",
        description: "100% secure checkout with trusted gateways.",
        icon: ShieldCheck,
      },
      {
        id: 4,
        title: "24/7 Support",
        description: "Our team is here whenever you need help.",
        icon: Headset,
      },
    ],
  ];

  return (
    <div className='text-black text-lg flex flex-col gap-20 my-20 justify-center border-r border-black/45 px-10'>
      {
        trustFeatures.map((i, idx) => {
          return <div key={idx} className='flex gap-10 justify-between'>
            {
              i.map((j) => {
                const Icon = j.icon

                return <div key={j.id} className='w-80'>
                  <div>
                    <div className='py-2'>
                      <Icon size={32} className='text-blue-600'/>
                    </div>

                    <div className='text-xl font-semibold'>{j.title}</div>
                  </div>
                  <div className='flex flex-nowrap text-gray-600'>{j.description}</div>
                </div>
              })
            }
          </div>
        })
      }
    </div>
  )
}

export default Services
