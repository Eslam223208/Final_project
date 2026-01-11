'use client';
import { useSession, signOut } from 'next-auth/react';
import Link from 'next/link';
import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { getCart } from '@/src/apis/cart/get-cart.api';

export default function Navbar() {
  const [toggle, setToggle] = React.useState(false);
  const { data: session, status } = useSession();
  
  const { data: cartData } = useQuery({
    queryKey: ["cart"],
    queryFn: getCart,
    enabled: status === 'authenticated' && !!session,
    refetchOnWindowFocus: true,
    staleTime: 0,
  });

  const cartItemsCount = cartData?.data?.products?.length || 0;

  function handleToggle() {
    setToggle(!toggle);
  }

  const handleLogout = () => {
    signOut({ callbackUrl: "/login" });
  };

  const links = [
    { path: '/products', content: 'Products' },
    { path: '/categories', content: 'Categories' },
    { path: '/brands', content: 'Brands' },
    { path: '/cart', content: 'Cart' },
    { path: '/wishlist', content: 'Wishlist' },
    { path: '/orders', content: 'Orders' },
  ];

  const authLinks = [
    { path: '/login', content: 'Login' },
    { path: '/register', content: 'Register' },
  ];

  return (
    <nav className="bg-neutral-primary w-full z-20 top-0 start-0 border-b border-default bg-gray-100 fixed">
      <div className="max-w-screen-xl flex gap-4 md:gap-6 lg:gap-10 flex-wrap md:flex-nowrap items-center justify-between mx-auto p-3 md:p-4">
        
        <Link
          href="/"
          className="flex items-center space-x-2 md:space-x-3 rtl:space-x-reverse lg:me-12"
        >
          <i className="fa-solid fa-cart-shopping nav-icon text-green-600 text-xl md:text-2xl p-0 m-0"></i>
          <span className="text-heading self-center text-lg md:text-xl lg:text-2xl font-semibold whitespace-nowrap">FrechCart</span>
        </Link>

        <button
          onClick={handleToggle}
          type="button"
          className="inline-flex cursor-pointer items-center p-2 w-10 h-10 justify-center text-sm text-body rounded-base md:hidden hover:bg-neutral-secondary-soft hover:text-heading focus:outline-none focus:ring-2 focus:ring-neutral-tertiary"
        >
          <span className="sr-only">Open main menu</span>
          <svg
            className="w-6 h-6"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeWidth={2} d="M5 7h14M5 12h14M5 17h14" />
          </svg>
        </button>

        {/* Mobile Menu Overlay */}
        {toggle && (
          <div className="fixed inset-0 top-16 bg-white z-50 md:hidden">
            <div className="flex flex-col py-4">
              {/* Navigation Links */}
              <div className="space-y-2 px-4">
                {status === 'authenticated'
                  ? links.map((ele) => (
                      <Link
                        key={ele.content}
                        href={ele.path}
                        className="block w-full py-2 px-6 text-lg font-medium text-gray-800 hover:bg-green-50 hover:text-green-600 rounded-lg transition-colors duration-200 border-b border-gray-100"
                        onClick={() => setToggle(false)}
                      >
                        {ele.content}
                      </Link>
                    ))
                  : null}
              </div>

              {/* User Info Section */}
              {status === 'authenticated' && (
                <div className="mt-6 px-4 py-4 bg-gray-50 border-t border-gray-200">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center">
                        <span className="text-white font-semibold text-sm">
                          {session?.user?.name?.charAt(0)?.toUpperCase() || 'U'}
                        </span>
                      </div>
                      <div>
                        <p className="font-medium text-gray-800">Hi {session?.user?.name}</p>
                        <p className="text-sm text-gray-600">{session?.user?.email}</p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <Link
                      href="/cart"
                      className="flex items-center justify-between w-full py-3 px-4 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow"
                      onClick={() => setToggle(false)}
                    >
                      <div className="flex items-center space-x-3">
                        <i className="fa-solid fa-shopping-cart text-green-600"></i>
                        <span className="font-medium">Cart</span>
                      </div>
                      {cartItemsCount > 0 && (
                        <span className="bg-green-600 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                          {cartItemsCount}
                        </span>
                      )}
                    </Link>

                    <button
                      onClick={() => {
                        setToggle(false);
                        handleLogout();
                      }}
                      className="flex items-center space-x-3 w-full py-3 px-4 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors"
                    >
                      <i className="fa-solid fa-sign-out-alt"></i>
                      <span className="font-medium">Logout</span>
                    </button>
                  </div>
                </div>
              )}

              {/* Auth Links for non-authenticated users */}
              {status !== 'authenticated' && (
                <div className="mt-6 px-4 space-y-2">
                  {authLinks.map((ele) => (
                    <Link
                      key={ele.content}
                      href={ele.path}
                      className="block w-full py-4 px-6 text-lg font-medium text-gray-800 hover:bg-green-50 hover:text-green-600 rounded-lg transition-colors"
                      onClick={() => setToggle(false)}
                    >
                      {ele.content}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Desktop Menu */}
        <div className="hidden md:flex md:justify-center md:gap-5 md:items-center md:flex-1 md:ps-6 lg:ps-12">
          
          <ul className="font-medium flex flex-col p-4 md:p-0 mt-4 border border-default rounded-base bg-neutral-secondary-soft md:flex-row md:space-x-4 lg:space-x-6 xl:space-x-8 md:mt-0 md:border-0 md:bg-transparent md:justify-center lg:ps-5">
            {status === 'authenticated'
              ? links.map((ele) => (
                  <li key={ele.content}>
                    <Link
                      href={ele.path}
                      className="block py-2 px-3 text-sm md:text-base lg:text-base text-heading rounded hover:bg-neutral-tertiary md:hover:bg-transparent md:border-0 md:hover:text-green-600 md:p-0 transition-colors font-medium"
                    >
                      {ele.content}
                    </Link>
                  </li>
                ))
              : null}
          </ul>

          
          <ul className="font-medium flex flex-col p-4 md:p-0 mt-4 border border-default rounded-base bg-neutral-secondary-soft md:flex-row md:space-x-3 lg:space-x-4 md:mt-0 md:border-0 md:bg-transparent md:items-center ms-auto">
            {status === 'authenticated' ? (
              <>
                <li className="text-xs md:text-xs lg:text-sm">
                  Hi <span className="font-bold uppercase">{session?.user?.name}</span>
                </li>
                <li>
                  <Link href="/cart" className="relative flex items-center">
                    <i className="fa-solid fa-shopping-cart cursor-pointer text-lg md:text-base lg:text-lg"></i>
                    <span className="absolute -top-2 -right-2 bg-green-600 text-white text-[10px] md:text-xs font-bold rounded-full w-4 h-4 md:w-5 md:h-5 flex items-center justify-center">
                      {cartItemsCount || 0}
                    </span>
                  </Link>
                </li>
                <li>
                  <button className='cursor-pointer text-xs md:text-xs lg:text-sm hover:text-red-600 transition-colors' onClick={handleLogout}>Logout</button>
                </li>
              </>
            ) : (
              authLinks.map((ele) => (
                <li key={ele.content}>
                  <Link
                    href={ele.path}
                    className="block py-2 px-3 text-sm md:text-xs lg:text-sm text-heading rounded hover:bg-neutral-tertiary md:hover:bg-transparent md:border-0 md:hover:text-green-600 md:p-0 transition-colors"
                  >
                    {ele.content}
                  </Link>
                </li>
              ))
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
}
