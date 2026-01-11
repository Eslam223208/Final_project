import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-800 text-white">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="md:col-span-1">
            <div className="flex items-center space-x-2 mb-4">
              <i className="fa-solid fa-cart-shopping text-2xl text-green-500"></i>
              <span className="text-xl font-bold">FreshCart</span>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed">
              Your trusted online marketplace for fresh products and quality goods.
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-1">
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="/products" className="text-gray-300 hover:text-green-400 transition-colors">Products</a></li>
              <li><a href="/categories" className="text-gray-300 hover:text-green-400 transition-colors">Categories</a></li>
              <li><a href="/brands" className="text-gray-300 hover:text-green-400 transition-colors">Brands</a></li>
              <li><a href="/orders" className="text-gray-300 hover:text-green-400 transition-colors">My Orders</a></li>
            </ul>
          </div>

          {/* Customer Service */}
          <div className="md:col-span-1">
            <h3 className="text-lg font-semibold mb-4">Customer Service</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="text-gray-300 hover:text-green-400 transition-colors">Contact Us</a></li>
              <li><a href="#" className="text-gray-300 hover:text-green-400 transition-colors">FAQ</a></li>
              <li><a href="#" className="text-gray-300 hover:text-green-400 transition-colors">Shipping Info</a></li>
              <li><a href="#" className="text-gray-300 hover:text-green-400 transition-colors">Returns</a></li>
            </ul>
          </div>

          {/* Social Media */}
          <div className="md:col-span-1">
            <h3 className="text-lg font-semibold mb-4">Follow Us</h3>
            <div className="flex space-x-4">
              <Link href="/" className="text-gray-300 hover:text-green-400 transition-colors">
                <i className="fab fa-facebook-f text-xl"></i>
              </Link>
              <Link href="/" className="text-gray-300 hover:text-green-400 transition-colors">
                <i className="fab fa-twitter text-xl"></i>
              </Link>
              <Link href="/" className="text-gray-300 hover:text-green-400 transition-colors">
                <i className="fab fa-instagram text-xl"></i>
              </Link>
              <Link href="/" className="text-gray-300 hover:text-green-400 transition-colors">
                <i className="fab fa-linkedin-in text-xl"></i>
              </Link>
            </div>
          </div>
        </div>

        <hr className="my-8 border-gray-600" />

        <div className="flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-300 text-sm text-center md:text-left">
            © 2024 FreshCart. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0 text-sm">
            <a href="#" className="text-gray-300 hover:text-green-400 transition-colors">Privacy Policy</a>
            <a href="#" className="text-gray-300 hover:text-green-400 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
