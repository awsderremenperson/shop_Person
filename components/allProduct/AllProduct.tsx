"use client";

import { GetAllProduct } from '@/Request/request';
import { Product } from '@/typing'
import { Loader } from 'lucide-react';
import React, { useEffect, useState } from 'react'
import Card from './ui/Card';

const AllProduct = () => {
    const [product, setProduct] = useState<Product[]|null>(null);
    const [loading, setLoading] = useState(true);

    console.log(product);

    useEffect( () => {
        const getData = async () => {
            setLoading(true)
            try{
                const products: Product[] = await GetAllProduct();
                setProduct(products);
            } catch(e) {
                console.log(e);
            } finally {
                setLoading(false);
            }
        };

        getData();
    }, [])
  return (
    <div className='pt-6 pb-12'>
        <h1 className='text-center font-bold text-2xl'>All Products</h1>
        {loading ? (
            <div className='flex justify-center items-center mt-16'>
                <Loader size={32} className='animate-spin' />
            </div>
        ) : (
            <div className='w-4/5 mx-auto mt-16 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3'>
                {product?.map(item => (
                    <Card key={item.id} product={item}/>
                ))}
            </div>
        )}
    </div>
  )
}

export default AllProduct