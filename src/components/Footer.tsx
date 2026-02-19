import React from "react";
import { Facebook, Twitter, Instagram } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-gray-200 mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <h3 className="font-bold text-gray-900">Support</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li><a href="#" className="hover:underline">Help Center</a></li>
              <li><a href="#" className="hover:underline">School Safety</a></li>
              <li><a href="#" className="hover:underline">Parent Guide</a></li>
            </ul>
          </div>
          <div className="space-y-4">
            <h3 className="font-bold text-gray-900">Community</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li><a href="#" className="hover:underline">Patna Education Forum</a></li>
              <li><a href="#" className="hover:underline">Events</a></li>
              <li><a href="#" className="hover:underline">School Reviews</a></li>
            </ul>
          </div>
          <div className="space-y-4">
            <h3 className="font-bold text-gray-900">About</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li><a href="#" className="hover:underline">About PatnaSchools</a></li>
              <li><a href="#" className="hover:underline">Careers</a></li>
              <li><a href="#" className="hover:underline">Press</a></li>
            </ul>
          </div>
          <div className="space-y-4">
            <h3 className="font-bold text-gray-900">Social</h3>
             <div className="flex space-x-4 text-gray-600">
                <Facebook size={20} className="cursor-pointer hover:text-rose-500" />
                <Twitter size={20} className="cursor-pointer hover:text-rose-500" />
                <Instagram size={20} className="cursor-pointer hover:text-rose-500" />
             </div>
          </div>
        </div>
        <div className="mt-8 border-t border-gray-200 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-600">
            <p>© 2024 PatnaSchools, Inc.</p>
            <div className="flex space-x-4 mt-4 md:mt-0">
                <a href="#" className="hover:underline">Privacy</a>
                <a href="#" className="hover:underline">Terms</a>
                <a href="#" className="hover:underline">Sitemap</a>
            </div>
        </div>
      </div>
    </footer>
  );
}
