"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getCart } from "@/src/apis/cart/get-cart.api";
import { clearCart } from "@/src/apis/cart/clear-cart.api";
import CartItem from "@/src/components/cart-item";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

export default function CartPage() {
  const queryClient = useQueryClient();
  const router = useRouter();

  const { data: cartData, isLoading, error } = useQuery({
    queryKey: ["cart"],
    queryFn: getCart,
  });

  const clearMutation = useMutation({
    mutationFn: clearCart,
    onSuccess: () => {
      toast.success("Cart cleared");
      queryClient.invalidateQueries({ queryKey: ["cart"] });
    },
    onError: (error: any) => {
      toast.error(error?.message || "Failed to clear cart");
    },
  });

  const cartItems = cartData?.data?.products || [];
  const totalPrice = cartData?.data?.totalCartPrice || 0;

  if (isLoading) return <div className="container mx-auto p-4 flex justify-center items-center"><i className='text-2xl fa-spin fa-spinner fa-solid'></i></div>;

  if (error) return <div className="container mx-auto p-4">Error loading cart</div>;

  return (
    <div className="container mx-auto p-4">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Your Cart</h1>
        <button
          onClick={() => router.push("/checkout")}
          className="bg-blue-500 text-white px-6 py-2 rounded hover:bg-blue-600 transition-colors"
        >
          Check Out
        </button>
      </div>

      {cartItems.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          <div className="mb-4 p-4 bg-gray-50 rounded">
            <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-2 md:gap-0">
              <p className="text-lg font-semibold">Total Number of Carts: {cartItems.length}</p>
              <p className="text-lg font-semibold">Total Price: {totalPrice} EGP</p>
            </div>
          </div>

          <div className="space-y-4">
            {cartItems.map((item: any) => (
              <CartItem key={item._id} item={item} />
            ))}
          </div>

          <div className="mt-6 flex justify-center">
            <button
              onClick={() => clearMutation.mutate()}
              disabled={clearMutation.isPending}
              className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 disabled:opacity-50 w-1/2"
            >
              {clearMutation.isPending ? "Clearing..." : "Clear Cart"}
            </button>
          </div>
        </>
      )}
    </div>
  );
}
