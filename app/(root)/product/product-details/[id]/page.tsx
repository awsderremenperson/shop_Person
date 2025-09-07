import { GetAllProduct, getSignleProduct } from '@/Request/request';
import { Product } from '@/typing';
import { Loader, StarHalfIcon } from 'lucide-react';
import Image from 'next/image';
import React from 'react'
import AddToCart from './ui/add-cart';
import Card from '@/components/allProduct/ui/Card';

const ProductDetails = async ({params}: {params: {id: string}}) => {

    const id = params.id;
    const signleProduct: Product = await getSignleProduct(id);
    const allProducts: Product[] = await GetAllProduct();
    
    // Фильтруем related products по категории
    const relatedProducts = allProducts.filter(
        product => product.category === signleProduct.category && product.id !== signleProduct.id
    ).slice(0, 4); // Берем только 4 товара

    const num = Math.round(signleProduct?.rating?.rate);
    const starArray = new Array(num).fill(0);

    return (
        <div className='mt-20'>
            <div className='w-4/5 mx-auto grid grid-cols-1 lg:grid-cols-7 items-center gap-4'>
                
                <div className='col-span-3 mb-6 lg:mb-0'>
                    <Image
                        src={signleProduct.image}
                        alt={signleProduct.title}
                        width={400}
                        height={400}
                        priority={true}
                        className="object-contain"
                    />
                </div>
            
            <div className='col-span-4'>
                <h1 className='lg:text-3xl text-2xl font-bold text-black'>
                    {signleProduct.title}
                </h1>
                <div className='mt-2 flex items-center space-x-2'>
                    <div className='flex items-center'>
                        {starArray.map((_, index) =>( 
                            <StarHalfIcon 
                            key={index}
                            size={20}
                            fill="yellow"
                            className="text-yellow-600"
                            />
                        ))}
                    </div>
                    <p className="text-base text-gray-700 font-semibold">
                        ({signleProduct?.rating.count} Reviews)
                    </p>
                </div>
                <div className='w-1/4 h-[1.6px] bg-gray-400 rounded-lg block mt-4 opacity-20 mb-4'/>
                <h1 className="lg:text-6xl md:text-4xl text-blue-950 font-bold">
                    ${signleProduct?.price.toFixed(2)}
                </h1>

                <p className='mt-4 text-base text-black opacity-70'>
                    {signleProduct?.description}
                </p>
                <p className='mt-2 text-sm text-black text-opacity-70 font-semibold'>
                Category : {signleProduct?.category}
                </p>
                <p className='mt-2 text-sm text-black text-opacity-70 font-semibold'>
                    Tag : Shop, WDM
                </p>
                <p className='mt-2 text-sm text-black text-opacity-70 font-semibold'>
                SKU : {Math.floor(Math.random() * 500)}
                </p>
                    <AddToCart product={signleProduct}/>
                </div>
            </div>
            <div className='w-4/5 mt-16 mx-auto'>
                <h1 className='text-2xl text-black font-semibold'>
                    Related Product            
                </h1>
                <div className='mt-16 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-12'>
                    {relatedProducts.length > 0 ? (
                        relatedProducts.map((product) => (
                            <Card key={product.id} product={product}/>
                        ))
                    ) : (
                        <p className="col-span-full text-center text-gray-500">
                            No related products found
                        </p>
                    )}
                </div>
            </div>
        </div>
    )
}

export default ProductDetails