'use client'

import { Button } from '@/components/ui/button'
import PayPalButton from '@/Helper/payPalButton/PayPalButton'
import { RootState } from '@/store'
import { addItem, CartItem, clearCart, removeItem } from '@/store/cartSlice'
import { useUser } from '@clerk/nextjs'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'
import { useRouter } from 'next/navigation'
import { useDispatch, useSelector } from 'react-redux'

const Cart = () => {
  const dispatch = useDispatch();
  const router = useRouter()

  const addItemHandler = (item: CartItem) => {
    dispatch(addItem(item));
  }
  
  const removeItemHandler = (id: number) => {
    dispatch(removeItem(id)); // Исправлено: используем removeItem вместо addItem
  }

  const handleSuccess = (details: any) => { // Исправлена опечатка в названии функции
    router.push('/success'); // Исправлена опечатка в пути
    dispatch(clearCart())
  }

  const items = useSelector((state: RootState) => state.cart.items)
  const totalQuantity = items.reduce((total, item) => total + item.quantity, 0)  
  const totalPrice = items.reduce((total, item) => total + (item.price * item.quantity), 0).toFixed(2);
  const vat = (+totalPrice * 0.15).toFixed(2);
  const totalPriceWithVat = (+totalPrice + +vat).toFixed(2);

  const { user, isLoaded } = useUser()

  return (
    <div className='mt-8 min-h-[60vh]'>
      {items.length === 0 ? (
        <div className='flex items-center w-full h-[80vh] flex-col justify-center'>
          <Image 
            src="/assets/cart.svg"
            alt='empty_cart' 
            width={400} 
            height={400} 
            className='object-cover mx-auto'
          />
          <h1 className='mt-8 text-2xl font-semibold'>
            Your Cart is empty  
          </h1>
          <Link href="/">
            <Button>
              Shop Now
            </Button>
          </Link>   
        </div>
      ) : (
        <div className='md:w-4/5 w-[95%] mx-auto grid grid-cols-1 xl:grid-cols-6 gap-12'>
          {/* Блок с товарами - занимает 4 колонки */}
          <div className='rounded-lg shadow-md overflow-hidden xl:col-span-4'>
            <h1 className='pt-4 text-xl sm:text-2xl md:text-3xl font-bold text-white bg-blue-700 p-4'>
              Your Cart ({totalQuantity} {totalQuantity === 1 ? 'item' : 'items'})
            </h1>
            {items.map((item) => (
              <div 
                className='flex flex-col md:flex-row pb-6 mt-2 p-5 border-b-[1.5px] border-opacity-25 border-gray-700 items-center space-y-4 md:space-y-0 md:space-x-10' 
                key={item.id}
              >
                <div className='flex-shrink-0'>
                  <Image 
                    src={item.image}
                    alt={item.title}
                    width={100}
                    height={100}
                    className='object-contain'
                  />
                </div>
                <div className='flex-grow'>
                  <h1 className='md:text-xl text-base font-bold text-black line-clamp-2'>
                    {item.title}
                  </h1>
                  <h1 className='md:text-lg text-sm font-semibold text-gray-600 mt-1'>
                    Category: {item.category}
                  </h1>
                  <h1 className='md:text-2xl text-lg font-bold text-blue-950 mt-2'>
                    ${item.price}
                  </h1>
                  <h1 className='md:text-lg text-sm font-semibold text-gray-700 mt-1'>
                    Quantity: {item.quantity}
                  </h1>
                  <h1 className='md:text-lg text-sm font-semibold text-green-600 mt-1'>
                    Total: ${(item.price * item.quantity).toFixed(2)}
                  </h1>
                  <div className='flex items-center mt-4 space-x-2'>
                    <Button size="sm" onClick={() => addItemHandler(item)}>Add More</Button>
                    <Button variant="destructive" onClick={() => removeItemHandler(item.id)} size="sm">Remove</Button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Блок с итогами - занимает 2 колонки */}
          <div className='xl:col-span-2'>
            <div className='bg-indigo-950 sticky top-6 p-6 rounded-lg shadow-lg'>
              <h1 className='text-center mb-6 text-white text-2xl font-semibold'>Order Summary</h1>
              <div className='w-full h-[1.2px] bg-white bg-opacity-20'/>
              
              <div className='flex mt-4 text-lg font-semibold text-white items-center justify-between'>
                <span>Subtotal</span>
                <span>${totalPrice}</span>
              </div>
              
              <div className='flex mt-3 text-lg font-semibold text-white items-center justify-between'>
                <span>VAT (15%)</span>
                <span>${vat}</span>
              </div>
              
              <div className='flex mt-3 text-lg font-semibold text-white items-center justify-between'>
                <span>Shipping</span>
                <span className='text-green-400'>Free</span>
              </div>

              <div className='w-full h-[1.2px] bg-white bg-opacity-20 mt-4'/>
              
              <div className='flex mt-4 text-xl font-bold text-white items-center justify-between'>
                <span>Total</span>
                <span>${totalPriceWithVat}</span>
              </div>

              <div className='mt-6 space-y-3'>
                {!user && isLoaded ? (
                  <Link href="/sign-in" className='block'>
                    <Button className='w-full bg-green-600 hover:bg-green-700 text-white py-3 text-lg'>
                      Sign In to Checkout
                    </Button>
                  </Link>
                ) : (
                  <Button className='w-full bg-green-600 hover:bg-green-700 text-white py-3 text-lg'>
                    Proceed to Checkout
                  </Button>
                )}

                <PayPalButton amount={totalPriceWithVat} onSuccess={handleSuccess} />
                
                <Link href="/">
                  <Button variant="outline" className='w-full border-white hover:bg-yellow-50 hover:text-indigo-950'>
                    Continue Shopping
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Cart