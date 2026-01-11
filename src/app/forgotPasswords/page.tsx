"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { zodResolver } from "@hookform/resolvers/zod";
import * as zod from "zod";
import { useRouter } from "next/navigation";

const forgotPasswordSchema = zod.object({
  email: zod.string().nonempty("This field is required").email("Invalid email"),
});

type ForgotPasswordValidation = zod.infer<typeof forgotPasswordSchema>;

export default function Page() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const form = useForm<ForgotPasswordValidation>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: {
      email: "",
    },
  });

  async function onSubmit(data: ForgotPasswordValidation) {
    setLoading(true);
    try {
      const res = await fetch(
        "https://ecommerce.routemisr.com/api/v1/auth/forgotPasswords",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ email: data.email }),
        }
      );

      const result = await res.json();

      if (res.ok) {
        toast.success("Reset code sent to your email!");
        setTimeout(() => {
          router.push("/resetPassword"); // تحويل للصفحة الجديدة
        }, 1000);
      } else {
        toast.error(result.message || "Something went wrong");
      }
    } catch (error) {
      toast.error("Network error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Form {...form}>
      <form className="w-1/2 mx-auto" onSubmit={form.handleSubmit(onSubmit)}>
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem className="my-7">
              <FormLabel>Email:</FormLabel>
              <FormControl>
                <Input {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button className="bg-green-500 ms-auto block text-white hover:bg-green-400 cursor-pointer">
          {loading ? <i className="fa-solid fa-spinner fa-spin"></i> : "Send Code"}
        </Button>
      </form>
    </Form>
  );
}
