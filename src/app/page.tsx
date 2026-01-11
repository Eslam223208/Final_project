import React, { Suspense } from 'react'
import FeaturedProducts from '../components/FeaturedProducts'
import CategoriesSection from '../components/CategoriesSection'
import Loading from '../Loading'
import Link from 'next/link'
import dynamicImport from 'next/dynamic'

const AuthSection = dynamicImport(() => import('../components/AuthSection'), {
  loading: () => null
})

export const dynamic = 'force-dynamic';

export default function page() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-green-400 to-blue-500 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">Welcome to FreshCart</h1>
          <p className="text-xl md:text-2xl mb-8">Discover amazing products at great prices</p>
          <Link href="/products" className="bg-white text-green-600 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition duration-300">
            Shop Now
          </Link>
        </div>
      </div>

      {/* Featured Products */}
      <div className="container mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center mb-12">Featured Products</h2>
        <Suspense fallback={<Loading />}>
          <FeaturedProducts />
        </Suspense>
      </div>

      {/* Categories Section */}
      <div className="bg-white py-16">
        <Suspense fallback={<div className="container mx-auto px-4 text-center py-8"><Loading /></div>}>
          <CategoriesSection />
        </Suspense>
      </div>

      {/* Call to Action - Only for unauthenticated users */}
      <AuthSection />
    </div>
  )
}
