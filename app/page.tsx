import AllProduct from '@/components/allProduct/AllProduct'
import Category from '@/components/category/Category'
import { Home } from '@/components/Home/Home'
import React from 'react'

const page = () => {
  return (
    <div>
      <Home/>
      <Category/>
      <AllProduct/>
    </div>
  )
}

export default page