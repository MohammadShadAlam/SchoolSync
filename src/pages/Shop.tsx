import React, { useState } from "react";
import { products } from "@/data/mockData";
import { ProductCard } from "@/components/ProductCard";
import { Book, Shirt, PenTool, LayoutGrid } from "lucide-react";
import { cn } from "@/utils/cn";

const categories = [
  { name: "All", icon: LayoutGrid },
  { name: "Book", icon: Book },
  { name: "Uniform", icon: Shirt },
  { name: "Stationery", icon: PenTool },
];

export function Shop() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProducts = activeCategory === "All"
    ? products
    : products.filter((p) => p.category === activeCategory);

  return (
    <div className="pt-24 pb-16 min-h-screen max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">School Essentials</h1>
        <p className="text-gray-600 mt-2">Everything your child needs for school, delivered to your doorstep.</p>
      </div>

      {/* Category Filter */}
      <div className="flex gap-4 mb-8 overflow-x-auto pb-2 scrollbar-hide">
        {categories.map((cat) => (
          <button
            key={cat.name}
            onClick={() => setActiveCategory(cat.name)}
            className={cn(
              "flex items-center gap-2 px-4 py-2 rounded-full border transition-all whitespace-nowrap",
              activeCategory === cat.name
                ? "bg-black text-white border-black"
                : "bg-white text-gray-700 border-gray-300 hover:border-black"
            )}
          >
            <cat.icon size={16} />
            <span className="text-sm font-medium">{cat.name}</span>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
