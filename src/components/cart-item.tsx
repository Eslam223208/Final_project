"use client";

import Image from "next/image";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { removeCartItem } from "@/src/apis/cart/remove-cart-item.api"; // متوافق مع alias
import { updateCartQuantity } from "@/src/apis/cart/update-quantity.api";

type CartItemProps = {
  item: {
    _id: string; // cart item id
    product: {
      _id: string; // product id
      title: string;
      imageCover: string;
      price: number;
    };
    count: number;
    price?: number;
  };
};

export default function CartItem({ item }: CartItemProps) {
  const queryClient = useQueryClient();

  // remove
  const removeMutation = useMutation({
    mutationFn: (id: string) => removeCartItem(id),
    onSuccess: () => {
      toast.success("Item removed");
      queryClient.invalidateQueries({ queryKey: ["cart"] });
    },
    onError: (error: any) => {
      toast.error(error?.message || "Failed to remove item");
    },
  });

  // update quantity
  const updateMutation = useMutation({
    mutationFn: (payload: { productId: string; count: number }) =>
      updateCartQuantity(payload.productId, payload.count),
    onSuccess: () => {
      toast.success("Quantity updated");
      queryClient.invalidateQueries({ queryKey: ["cart"] });
    },
    onError: (error: any) => {
      toast.error(error?.message || "Failed to update quantity");
    },
  });

  return (
    <div className="flex justify-between items-start py-6 border-b border-gray-300">
      <div className="flex gap-4 flex-1">
        <div className="relative w-24 h-24 flex-shrink-0">
          <Image
            src={item.product.imageCover}
            alt={item.product.title}
            fill
            className="object-cover rounded"
          />
        </div>

        <div className="flex-1">
          <h3 className="font-semibold text-lg mb-1">{item.product.title}</h3>
          <p className="text-gray-700 mb-2">{item.price} EGP</p>
          <button
            onClick={() => removeMutation.mutate(item.product._id)}
            className="text-red-500 text-sm flex items-center gap-1 hover:text-red-700"
          >
            <i className="fa-solid fa-trash text-xs"></i>
            Remove
          </button>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button
          className="bg-green-500 text-white w-8 h-8 rounded flex items-center justify-center hover:bg-green-600 transition-colors disabled:opacity-50"
          onClick={() =>
            updateMutation.mutate({
              productId: item.product._id,
              count: item.count + 1,
            })
          }
          disabled={updateMutation.isPending}
        >
          +
        </button>

        <span className="text-lg font-semibold min-w-[30px] text-center">
          {item.count}
        </span>

        <button
          className="bg-green-500 text-white w-8 h-8 rounded flex items-center justify-center hover:bg-green-600 transition-colors disabled:opacity-50"
          disabled={item.count === 1 || updateMutation.isPending}
          onClick={() =>
            updateMutation.mutate({
              productId: item.product._id,
              count: item.count - 1,
            })
          }
        >
          -
        </button>
      </div>
    </div>
  );
}
