"use client";

import { Button } from '@/components/ui/button';
import { RootState } from '@/store';
import { addItem } from '@/store/cartSlice';
import { Product } from '@/typing'
import { Heart, ShoppingBag, StarIcon } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useDispatch} from 'react-redux';

type Props = {
    product: Product;
};

const Card = ({product}: Props) => {

    const num = Math.round(product.rating.rate)
    const ratingArray = new Array(num).fill(0);
   
    const dispatch = useDispatch();
    const addToCartHandler = (product: Product) => {
        // Временное решение
        console.log("Item Added to Cart:", product.title)
        
        // Или показываем alert
        alert("Item Added to Cart")
        
        dispatch(addItem(product))
      }

    return (
        <div className='p-4'>
            <div className='w-[200px] h-[150px]'>
                <Image 
                src={product.image}
                alt={product.title}
                width={100}
                height={100}
                className='w-[80%] h-[80%] object-contain'
                />
                
            </div>
            <p className='mt-5 text-xs capitalize text-gray-600'>
                {product.category}
            </p>
            <Link href={`/product/product-details/${product.id}`}>
                    <h1 className='text-lg cursor-pointer hover:text-blue-900 transition-all hover:underline sm:w-full sm:truncate mt-2 text-black font-semibold'>
                        {product.title}
                    </h1>
            </Link>
                <div className='flex items-center'>
                        {ratingArray.map((person) => (
                            <StarIcon
                            key={Math.random() * 1000}
                            size={16}
                            fill='yellow'
                            className='text-yellow-500'
                            />
                     ))}
                </div>
                <div className='flex mt-2 items-center space-x-2'>
                    <p className='text-black text-base line-through font-semibold opacity-50'>
                        {`$${(product.price + 10).toFixed(2)}`}
                    </p>
                    <p className={"text-black text-lg font-bold opacity-80"}>
                        ${product.price}
                    </p>
                </div>
                <div className='mt-4 flex items-center space-x-2'>
                    <Button
                    onClick={() => {
                        addToCartHandler(product)
                    }}
                    size={"icon"}>
                        <ShoppingBag size={18} />
                    </Button>
                    <Button size={"icon"} className='bg-red-500'>
                        <Heart size={18} />
                    </Button>
                </div>
        </div>
    )
}

export default Card