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
import {  loginScheme, loginSchemeValidation,  } from "@/src/scheme/login.scheme";

import { zodResolver } from "@hookform/resolvers/zod";
import { signIn } from "next-auth/react";
import Link from "next/link";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";

export default function Page() {
  const [Loading, setLoading] = useState(false)
  const form = useForm<loginSchemeValidation>(
    {
      resolver:zodResolver(loginScheme),
      defaultValues: {
        email: '',
        password: '',
      },
    }
  );

  //handel submit
  async function onsubmit(data:loginSchemeValidation) {
    setLoading(true)
    const response = await signIn('credentials', {
      email:data.email,
      password:data.password,
      callbackUrl:'/',
      redirect:false
    })
    if(response?.ok){
      window.location.href=response.url || '/'
      setLoading(false)
      toast.success('login successful')
    }
    else{
      toast.error('incorrect email or password')
      setLoading(false)
    }
  }

  

  return (
    <>
      <Form {...form}>
        <form className=" w-1/2 mx-auto" onSubmit={form.handleSubmit(onsubmit)}>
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

          <div className="flex">
            <div className="flex mb-5">
            <Link
              href="/forgotPasswords"
              className="text-lg font-bold hover:text-green-700 duration-300"
            >
              Forgot Password?
            </Link>
          </div>

          <Button
            type="submit"
            className="bg-green-500 ms-auto block text-white hover:bg-green-900 cursor-pointer"
          >
            {Loading ? (
              <i className="fa-solid fa-spinner fa-spin text-white"></i>
            ) : (
              "Login"
            )}
          </Button>
          </div>
        </form>
      </Form>
    </>
  );
}
