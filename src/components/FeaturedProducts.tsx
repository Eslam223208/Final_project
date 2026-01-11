import { ProductInterface } from '../interfaces/products.interface';
import ProductItem from './ProductItem';

export default async function FeaturedProducts() {
  try {
    const res = await fetch('https://ecommerce.routemisr.com/api/v1/products', {
      cache: "no-store",
    });

    const responseData = await res.json();
    const data: ProductInterface[] = responseData.data || [];

    if (!data || data.length === 0) {
      return (
        <div className="text-center py-8">
          <p className="text-gray-500">Featured products will be available soon.</p>
          <p className="text-sm text-gray-400 mt-2">Check back later for amazing deals!</p>
        </div>
      );
    }

    return (
      <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6'>
        {data.slice(0, 12).map((product: ProductInterface) => (
          <ProductItem key={product._id} product={product} />
        ))}
      </div>
    );
  } catch (error) {
    console.error('Error fetching featured products:', error);
    return (
      <div className="text-center py-8">
        <p className="text-gray-500">Unable to load featured products at the moment.</p>
        <p className="text-sm text-gray-400 mt-2">Please try again later.</p>
      </div>
    );
  }
}
