import React from "react";
import { Link } from "react-router-dom";
import { Search, Menu, User, ShoppingBag } from "lucide-react";
import { cn } from "@/utils/cn";

export function Navbar() {
  return (
    <nav className="fixed top-0 z-50 w-full bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="h-10 w-10 bg-rose-500 rounded-lg flex items-center justify-center text-white font-bold text-xl">
              P
            </div>
            <span className="text-xl font-bold text-rose-500 hidden md:block">
              PatnaSchools
            </span>
          </Link>

          {/* Search Bar - Airbnb Style */}
          <div className="hidden md:flex items-center border border-gray-300 rounded-full py-2 px-4 shadow-sm hover:shadow-md transition-shadow cursor-pointer">
            <div className="px-4 border-r border-gray-300 text-sm font-semibold text-gray-900">
              Any School
            </div>
            <div className="px-4 border-r border-gray-300 text-sm font-semibold text-gray-900">
              Any Location
            </div>
            <div className="pl-4 text-sm text-gray-500">Add Items</div>
            <div className="ml-4 bg-rose-500 p-2 rounded-full text-white">
              <Search size={16} />
            </div>
          </div>

          {/* Right Menu */}
          <div className="flex items-center gap-4">
            <Link
              to="/shop"
              className="text-sm font-semibold text-gray-700 hover:bg-gray-100 px-3 py-2 rounded-full transition-colors hidden md:block"
            >
              School Essentials
            </Link>
            <div className="flex items-center border border-gray-300 rounded-full p-1 hover:shadow-md transition-shadow cursor-pointer gap-2 pl-3">
              <Menu size={18} className="text-gray-600" />
              <div className="bg-gray-500 rounded-full p-1 text-white">
                <User size={18} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
