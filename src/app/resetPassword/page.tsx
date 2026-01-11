"use client";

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
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import { useState } from "react";

const resetSchema = z.object({
  code: z.string().nonempty("Reset code is required"),
  password: z
    .string()
    .nonempty("Password is required")
    .regex(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{6,}$/,
      "Password must contain uppercase, lowercase, number & special char"
    ),
  repassword: z.string().nonempty("Confirm password is required"),
}).refine((data) => data.password === data.repassword, {
  message: "Passwords do not match",
  path: ["repassword"],
});

type ResetForm = z.infer<typeof resetSchema>;

export default function ResetPage() {
  const [loading, setLoading] = useState(false);
  const form = useForm<ResetForm>({
    resolver: zodResolver(resetSchema),
    defaultValues: { code: "", password: "", repassword: "" },
  });

  const router = useRouter();

  async function onsubmit(data: ResetForm) {
    setLoading(true);
    try {
      const res = await fetch(
        "https://ecommerce.routemisr.com/api/v1/auth/verifyResetCode",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ resetCode: data.code, newPassword: data.password }),
        }
      );

      const result = await res.json();

      if (res.ok) {
        toast.success("Password reset successfully!");
        setTimeout(() => router.push("/login"), 1500);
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
      <form className="w-1/2 mx-auto" onSubmit={form.handleSubmit(onsubmit)}>
        <FormField
          control={form.control}
          name="code"
          render={({ field }) => (
            <FormItem className="my-7">
              <FormLabel>Reset Code:</FormLabel>
              <FormControl>
                <Input {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem className="my-7">
              <FormLabel>New Password:</FormLabel>
              <FormControl>
                <Input type="password" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="repassword"
          render={({ field }) => (
            <FormItem className="my-7">
              <FormLabel>Confirm Password:</FormLabel>
              <FormControl>
                <Input type="password" {...field} autoComplete="off" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button className="bg-green-500 ms-auto block text-white hover:bg-green-400 cursor-pointer">
          {loading ? <i className="fa-solid fa-spinner fa-spin"></i> : "Reset Password"}
        </Button>
      </form>
    </Form>
  );
}
