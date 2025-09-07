'use client' // ← Добавьте эту строку

import { Button } from '@/components/ui/button'
import { addItem, CartItem } from '@/store/cartSlice';
import { Product } from '@/typing';
import React from 'react'
import { useDispatch } from 'react-redux';

const AddToCart = ({product}: {product: Product}) => {
  const dispatch = useDispatch();
  const addToCartHandler = () => {
    alert("Item Added to Cart")
    console.log("Item Added to Cart:", product.title)
    dispatch(addItem(product));}

  return <Button onClick={() => addToCartHandler()} className='mt-6'>Add To Cart</Button>
}

export default AddToCart