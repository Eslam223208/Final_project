"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getWishlist } from "@/src/apis/wishlist/get-wishlist.api";
import Loading from "@/src/Loading";
import { removeFromWishlist } from "../../apis/wishlist/remove-wishlist.api";
import toast from "react-hot-toast";
import { addToCart } from "@/src/apis/cart/add-cart.api";

function AddToCartButton({ productId }: { productId: string }) {
  const queryClient = useQueryClient();
  const addToCartMutation = useMutation({
    mutationFn: addToCart,
    onSuccess: (data) => {
      // Use message from API response if available
      const message = data?.message || "saved successful";
      toast.success(message);
      queryClient.invalidateQueries({ queryKey: ["cart"] });
    },
    onError: (error: any) => {
      // Get error message from API response
      const errorMessage = error?.message || "Failed to add to cart";
      
      // Check if it's authentication error
      if (errorMessage.toLowerCase().includes("unauthenticated") || 
          errorMessage.toLowerCase().includes("login")) {
        toast.error("login first");
      } else {
        // Use the exact error message from API
        toast.error(errorMessage);
      }
    },
  });

  return (
    <Button
      onClick={() => addToCartMutation.mutate(productId)}
      className="bg-transparent border-2 border-green-500 text-green-600 hover:bg-green-50 px-6 py-2 rounded-lg transition-colors"
      disabled={addToCartMutation.isPending}
    >
      {addToCartMutation.isPending ? (
        <i className='fa-spin fa-spinner fa-solid'></i>
      ) : (
        "add To Cart"
      )}
    </Button>
  );
}

export default function WishlistPage() {
  const queryClient = useQueryClient();
  const { data, isLoading, error } = useQuery({
    queryKey: ["wishlist"],
    queryFn: getWishlist,
  });

  const removeMutation = useMutation({
    mutationFn: (productId: string) => removeFromWishlist(productId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["wishlist"] });
    },
  });

  if (isLoading) return <Loading />;

  if (error) return <div className="container mx-auto p-4">Error loading wishlist</div>;

  const wishlist = data?.data || [];

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-6">Your Wishlist</h1>

      {wishlist.length === 0 ? (
        <p>Your wishlist is empty.</p>
      ) : (
        <>
          <div className="space-y-4">
            {wishlist && wishlist.map((item: any) => (
              <div key={item._id} className="flex justify-between items-start py-6 border-b border-gray-300">
                <div className="flex gap-4 flex-1">
                  <div className="relative w-24 h-24 flex-shrink-0">
                    <Image
                      src={item.imageCover}
                      alt={item.title}
                      fill
                      className="object-cover rounded"
                    />
                  </div>

                  <div className="flex-1">
                    <h3 className="font-semibold text-lg mb-1">{item.title}</h3>
                    <p className="text-gray-700 mb-2">{item.price} EGP</p>
                    <button
                      onClick={() => removeMutation.mutate(item._id)}
                      className="text-red-500 text-sm flex items-center gap-1 hover:text-red-700"
                      disabled={removeMutation.isPending}
                    >
                      <i className="fa-solid fa-trash text-xs"></i>
                      Remove
                    </button>
                  </div>
                </div>

                <AddToCartButton productId={item._id} />
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
