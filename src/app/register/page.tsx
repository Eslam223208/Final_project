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
import {
  registerSchema,
  RegisterSchemaValidation,
} from "@/src/scheme/register.scheme";
import { zodResolver } from "@hookform/resolvers/zod";
import { signIn } from "next-auth/react";
import React from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";

export default function page() {
  const form = useForm<RegisterSchemaValidation>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      repassword: "",
      Phone: "",
    },
  });

  // handel submit
  async function onsubmit(data: RegisterSchemaValidation) {
    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API || 'https://ecommerce.routemisr.com/api/v1'}/auth/signup`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name: data.name,
            email: data.email,
            password: data.password,
            rePassword: data.repassword,
            phone: data.Phone,
          }),
        }
      );

      const result = await response.json();
      if (response.ok) {
        toast.success("User registered successfully!");
        // Automatically log in the user after successful registration
        const loginResponse = await signIn('credentials', {
          email: data.email,
          password: data.password,
          callbackUrl: '/',
          redirect: false
        });
        if (loginResponse?.ok) {
          window.location.href = loginResponse.url || '/';
        } else {
          toast.error("Registration successful, but login failed. Please try logging in manually.");
        }
      } else {
        toast.error(result.message || "Something went wrong");
      }
    } catch (error) {
      toast.error("Network error");
    }
  }

  return (
    <>
      <Form {...form}>
        <form className="w-1/2 mx-auto" onSubmit={form.handleSubmit(onsubmit)}>
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem className="my-7">
                <FormLabel>Name:</FormLabel>
                <FormControl>
                  <div>
                    <Input {...field} />
                    {field.value}
                  </div>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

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

          <FormField
            control={form.control}
            name="password"
            render={({ field }) => (
              <FormItem className="my-7">
                <FormLabel>Password:</FormLabel>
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
                <FormLabel>Repassword:</FormLabel>
                <FormControl>
                  <Input type="password" {...field} autoComplete="off" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="Phone"
            render={({ field }) => (
              <FormItem className="my-7">
                <FormLabel>Phone:</FormLabel>
                <FormControl>
                  <Input type="tel" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <Button className="bg-green-500 ms-auto block text-white hover:bg-green-400 cursor-pointer">
            register
          </Button>
        </form>
      </Form>
    </>
  );
}
