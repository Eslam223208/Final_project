"use client";
import { Button } from "@/components/ui/button";
import React, { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getWishlist } from "../apis/wishlist/get-wishlist.api";
import { addToWishlist } from "../apis/wishlist/add-wishlist.api";
import { removeFromWishlist } from "../apis/wishlist/remove-wishlist.api";
import { useSession } from "next-auth/react";
import toast from "react-hot-toast";

interface HeartButtonProps {
  productId: string;
  className?: string;
}

export default function HeartButton({ productId, className }: HeartButtonProps) {
  const queryClient = useQueryClient();
  const { data: session, status } = useSession();
  const [localIsLiked, setLocalIsLiked] = useState(false);

  const { data: wishlist, isLoading: wishlistLoading } = useQuery({
    queryKey: ["wishlist"],
    queryFn: getWishlist,
    enabled: status === 'authenticated',
  });

  // Check if product is in wishlist
  const wishlistItems = wishlist?.data || [];
  const isInWishlist = wishlistItems.some((item: any) => item._id === productId);
  
  // Sync local state with wishlist data
  React.useEffect(() => {
    if (!wishlistLoading && isInWishlist !== localIsLiked) {
      setLocalIsLiked(isInWishlist);
    }
  }, [isInWishlist, wishlistLoading, localIsLiked]);

  const isLiked = localIsLiked || isInWishlist;

  const addMutation = useMutation({
    mutationFn: (productId: string) => addToWishlist(productId),
    onSuccess: (data) => {
      setLocalIsLiked(true);
      queryClient.invalidateQueries({ queryKey: ["wishlist"] });
      // Use message from API response if available
      const message = data?.message || "saved successful";
      toast.success(message);
    },
    onError: (error: any) => {
      // Get error message from API response
      const errorMessage = error?.message || "Failed to add to wishlist";
      
      // Check if it's authentication error
      if (errorMessage.toLowerCase().includes("unauthenticated") || 
          errorMessage.toLowerCase().includes("login") || 
          status === "unauthenticated") {
        toast.error("login first");
      } else {
        // Use the exact error message from API
        toast.error(errorMessage);
      }
      // Don't change heart color on error
    },
  });

  const removeMutation = useMutation({
    mutationFn: (productId: string) => removeFromWishlist(productId),
    onSuccess: (data) => {
      setLocalIsLiked(false);
      queryClient.invalidateQueries({ queryKey: ["wishlist"] });
      // Optionally show success message from API
      const message = data?.message || "Removed from wishlist";
      toast.success(message);
    },
    onError: (error: any) => {
      // Get error message from API response
      const errorMessage = error?.message || "Failed to remove from wishlist";
      
      // Check if it's authentication error
      if (errorMessage.toLowerCase().includes("unauthenticated") || 
          errorMessage.toLowerCase().includes("login") || 
          status === "unauthenticated") {
        toast.error("login first");
      } else {
        // Use the exact error message from API
        toast.error(errorMessage);
      }
    },
  });

  const handleClick = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    
    if (status === "unauthenticated") {
      toast.error("login first");
      return;
    }

    if (isLiked) {
      removeMutation.mutate(productId);
    } else {
      addMutation.mutate(productId);
    }
  };

  return (
    <Button
      onClick={handleClick}
      className={`text-xl transition-colors ${isLiked ? "text-red-500" : "text-gray-400"} ${className || ""}`}
      style={{ background: "none", border: "none", padding: 0 }}
      disabled={addMutation.isPending || removeMutation.isPending}
    >
      <i className="fa-solid fa-heart"></i>
    </Button>
  );
}
