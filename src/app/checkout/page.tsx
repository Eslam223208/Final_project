"use client";

import React, { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getCart } from "@/src/apis/cart/get-cart.api";
import { createCheckoutSession } from "@/src/apis/orders/create-checkout-session.api";
import { createCashOrder } from "@/src/apis/orders/create-cash-order.api";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

interface ShippingAddress {
  details: string;
  phone: string;
  city: string;
}

export default function CheckoutPage() {
  const router = useRouter();
  const queryClient = useQueryClient();

  const [shippingAddress, setShippingAddress] = useState<ShippingAddress>({
    details: "",
    phone: "",
    city: "",
  });

  const { data: cartData, isLoading } = useQuery({
    queryKey: ["cart"],
    queryFn: getCart,
  });

  const checkoutMutation = useMutation({
    mutationFn: (successUrl: string) => {
      const cartId = cartData?.data?._id;
      if (!cartId) throw new Error("Cart not found");
      return createCheckoutSession(cartId, successUrl);
    },
    onSuccess: (data) => {
      if (data.session?.url) {
        window.location.href = data.session.url;
      } else {
        toast.success("Checkout session created");
      }
    },
    onError: (error: any) => {
      toast.error(error?.message || "Failed to create checkout session");
    },
  });

  const cashOrderMutation = useMutation({
    mutationFn: (address: ShippingAddress) => {
      const cartId = cartData?.data?._id;
      if (!cartId) throw new Error("Cart not found");
      return createCashOrder(cartId, address);
    },
    onSuccess: (data) => {
      toast.success("Cash order created successfully!");
      queryClient.invalidateQueries({ queryKey: ["cart"] });
      router.push("/orders");
    },
    onError: (error: any) => {
      toast.error(error?.message || "Failed to create cash order");
    },
  });

  const cartItems = cartData?.data?.products || [];
  const totalPrice = cartData?.data?.totalCartPrice || 0;

  const handleOnlinePayment = () => {
    checkoutMutation.mutate(window.location.origin);
  };

  const handleCashPayment = () => {
    if (!shippingAddress.details || !shippingAddress.phone || !shippingAddress.city) {
      toast.error("Please fill in all shipping address fields");
      return;
    }
    cashOrderMutation.mutate(shippingAddress);
  };

  if (isLoading) return <div className="min-h-screen flex items-center justify-center"><i className='text-2xl fa-spin fa-spinner fa-solid'></i></div>;

  if (!cartData?.data || cartItems.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Your cart is empty</h2>
          <button
            onClick={() => router.push("/products")}
            className="bg-green-500 text-white px-6 py-2 rounded hover:bg-green-600"
          >
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-3xl font-bold text-center mb-8">Checkout</h1>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Shipping Address Form */}
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h2 className="text-xl font-semibold mb-6">Shipping Address</h2>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Address Details
                  </label>
                  <textarea
                    value={shippingAddress.details}
                    onChange={(e) => setShippingAddress(prev => ({ ...prev, details: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                    rows={3}
                    placeholder="Street address, building, apartment..."
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    value={shippingAddress.phone}
                    onChange={(e) => setShippingAddress(prev => ({ ...prev, phone: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                    placeholder="01xxxxxxxxx"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    City
                  </label>
                  <input
                    type="text"
                    value={shippingAddress.city}
                    onChange={(e) => setShippingAddress(prev => ({ ...prev, city: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                    placeholder="City name"
                  />
                </div>
              </div>
            </div>

            {/* Order Summary */}
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h2 className="text-xl font-semibold mb-6">Order Summary</h2>

              <div className="space-y-4 mb-6">
                {cartItems.map((item: any) => (
                  <div key={item._id} className="flex justify-between items-center">
                    <div className="flex items-center gap-3">
                      <img
                        src={item.product.imageCover}
                        alt={item.product.title}
                        className="w-12 h-12 object-cover rounded"
                      />
                      <div>
                        <h3 className="font-medium text-sm">{item.product.title}</h3>
                        <p className="text-gray-500 text-xs">Qty: {item.count}</p>
                      </div>
                    </div>
                    <span className="font-semibold">{item.price * item.count} EGP</span>
                  </div>
                ))}
              </div>

              <div className="border-t pt-4">
                <div className="flex justify-between items-center text-lg font-bold">
                  <span>Total:</span>
                  <span className="text-green-600">{totalPrice} EGP</span>
                </div>
              </div>

              {/* Payment Methods */}
              <div className="mt-6 space-y-3">
                <button
                  onClick={handleOnlinePayment}
                  disabled={checkoutMutation.isPending}
                  className="w-full bg-blue-500 text-white py-3 px-4 rounded-lg hover:bg-blue-600 disabled:opacity-50 transition-colors font-semibold"
                >
                  {checkoutMutation.isPending ? "Processing..." : "Pay Online"}
                </button>

                <button
                  onClick={handleCashPayment}
                  disabled={cashOrderMutation.isPending}
                  className="w-full bg-green-500 text-white py-3 px-4 rounded-lg hover:bg-green-600 disabled:opacity-50 transition-colors font-semibold"
                >
                  {cashOrderMutation.isPending ? "Processing..." : "Cash on Delivery"}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}