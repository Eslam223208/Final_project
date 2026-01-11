"use client";

import { Button } from "@/components/ui/button";
import { addToCart } from "@/src/apis/cart/add-cart.api";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";

export default function ProductButton({ id }: { id: string }) {
  const queryClient = useQueryClient();

  const { mutate, isPending } = useMutation({
    mutationFn: addToCart,
    onSuccess: (data) => {
      toast.success(data?.message || "Product added to cart");
      queryClient.invalidateQueries({ queryKey: ["cart"] });
    },
    onError: (error: any) => {
      toast.error(error?.message || "Something went wrong");
    },
  });

  return (
    <Button
      onClick={() => mutate(id)}
      disabled={isPending}
      className="w-full bg-green-500 hover:bg-green-600"
    >
      {isPending ? "Loading..." : "Add to cart"}
    </Button>
  );
}
