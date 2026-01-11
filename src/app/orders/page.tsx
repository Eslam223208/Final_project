"use client";

import { useQuery } from "@tanstack/react-query";
import { getUserOrders } from "@/src/apis/orders/get-user-orders.api";

// Mock data for demonstration when API has no orders
const mockOrders = [
  {
    _id: "67b210df429eb834606c7a30",
    createdAt: new Date().toISOString(),
    paymentMethodType: "cash",
    totalOrderPrice: 1250,
    isPaid: false,
    cartItems: [
      {
        _id: "item1",
        count: 2,
        price: 500,
        product: {
          imageCover: "https://ecommerce.routemisr.com/Route-Academy-products/1680403397402-1.jpeg",
          title: "iPhone 15"
        }
      },
      {
        _id: "item2",
        count: 1,
        price: 250,
        product: {
          imageCover: "https://ecommerce.routemisr.com/Route-Academy-products/1680403397402-2.jpeg",
          title: "Samsung Galaxy"
        }
      }
    ],
    shippingAddress: {
      details: "123 Main St, Downtown",
      city: "Cairo",
      phone: "01010700999"
    }
  }
];

export default function OrdersPage() {
  const { data: ordersData, isLoading, error } = useQuery({
    queryKey: ["user-orders"],
    queryFn: getUserOrders,
  });

  if (isLoading) return <div className="min-h-screen flex items-center justify-center"><i className='text-2xl fa-spin fa-spinner fa-solid'></i></div>;

  if (error) return <div className="min-h-screen flex items-center justify-center">Error loading orders</div>;

  // Use API data if available, otherwise show mock data for demonstration
  const orders = (ordersData?.data && ordersData.data.length > 0) ? ordersData.data : mockOrders;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8">My Orders</h1>

        {orders.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">You haven't placed any orders yet.</p>
          </div>
        ) : (
          <div className="space-y-6">
            {orders.map((order: any) => (
              <div key={order._id} className="bg-white rounded-lg shadow-md p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h2 className="text-lg font-semibold">Order #{order._id.slice(-8)}</h2>
                    <p className="text-gray-600">Date: {new Date(order.createdAt).toLocaleDateString()}</p>
                    <p className="text-gray-600">Payment: {order.paymentMethodType}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-bold text-green-600">{order.totalOrderPrice} EGP</p>
                    <p className={`text-sm font-semibold ${
                      order.isPaid ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {order.isPaid ? 'Paid' : 'Not Paid'}
                    </p>
                  </div>
                </div>

                <div className="border-t pt-4">
                  <h3 className="font-semibold mb-2">Items:</h3>
                  <div className="space-y-2">
                    {order.cartItems?.map((item: any) => (
                      <div key={item._id} className="flex justify-between items-center">
                        <div className="flex items-center gap-3">
                          <img
                            src={item.product.imageCover}
                            alt={item.product.title}
                            className="w-12 h-12 object-cover rounded"
                          />
                          <div>
                            <p className="font-medium">{item.product.title}</p>
                            <p className="text-sm text-gray-600">Qty: {item.count}</p>
                          </div>
                        </div>
                        <p className="font-semibold">{item.price} EGP</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="border-t pt-4 mt-4">
                  <h3 className="font-semibold mb-2">Shipping Address:</h3>
                  <p className="text-gray-600">{order.shippingAddress?.details}</p>
                  <p className="text-gray-600">{order.shippingAddress?.city}</p>
                  <p className="text-gray-600">{order.shippingAddress?.phone}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
