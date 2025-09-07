import Image from 'next/image'
import React from 'react'

const Footer = () => {
  return (
    <div className='pt-20 pb-12'>
        <div className='w-4/5 border-b-[1.2px] pb-8 border-b-slate-500 mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12'>
            <div>
                <h1 className='text-[25px] uppercase font-semibold text-black mb-4'>
                    WDW Shop
                </h1>
                <p className='text-sm text-black opacity-60'>
                    Lorem ipsum dolor sit amet, consectetur adipisicing elit. 
                    Architecto pariatur, cupiditate nihil in ex nam eius explicabo itaque 
                    magnam impedit vero repellendus qui labore maxime praesentium numquam amet nemo 
                    dolor!
                </p>
                <p className='text-base mt-6 text-black opacity-80'>
                       +61 415 696 676 - personuryanmen@gmail.com
                </p>
            </div>
            <div className='lg:mx-auto'>
                <h1 className="footer_title">Information</h1>
                <p className="footer_link">About us</p>
                <p className="footer_link">Privacy Police</p>
                <p className="footer_link">Return Police</p>
                <p className="footer_link">Drop Shipping</p>
                <p className="footer_link">Shipping Police</p>
            </div>
            
            <div className='lg:mx-auto'>
                <h1 className="footer_title">Account</h1>
                <p className="footer_link">Dashboard</p>
                <p className="footer_link">My Orders</p>
                <p className="footer_link">Account Details</p>
                <p className="footer_link">Toggle Orders</p>
            </div>

            <div className='lg:mx-auto'>
                <h1 className="footer_title">Shop</h1>
                <p className="footer_link">Affiliate</p>
                <p className="footer_link">Best Sellers</p>
                <p className="footer_link">Latest Products</p>
                <p className="footer_link">Sale Products</p>
            </div>
        </div>

    <div className='mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 justify-between w-4/5 mx-auto'>
        <p className="text-sm text-black opacity-60">
            © Copyright webdevwarriors 2024
        </p>
            <Image
                src="/assets/pay.svg"
                alt='pay'
                width={230}
                height={230}
                className="object-contain sm:ml-auto"
            />
        </div>
    </div>
  )
}

export default Footer