import React from "react";
import { Product } from "@/data/mockData";
import { ShoppingCart } from "lucide-react";
import { motion } from "framer-motion";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      className="group rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow bg-white border border-gray-100"
    >
      <div className="aspect-square relative overflow-hidden bg-gray-100">
        <img
          src={product.image}
          alt={product.name}
          className="object-cover h-full w-full group-hover:scale-110 transition-transform duration-300"
        />
        <button className="absolute bottom-4 right-4 bg-white p-2 rounded-full shadow-lg hover:bg-rose-500 hover:text-white transition-colors">
          <ShoppingCart size={18} />
        </button>
      </div>
      <div className="p-4 space-y-2">
        <div className="flex justify-between items-start">
          <h3 className="font-medium text-gray-900 line-clamp-2">{product.name}</h3>
          <span className="font-bold text-gray-900">₹{product.price}</span>
        </div>
        <p className="text-sm text-gray-500">{product.category}</p>
        <button className="w-full mt-2 py-2 px-4 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-900 font-medium text-sm transition-colors">
          View Details
        </button>
      </div>
    </motion.div>
  );
}
