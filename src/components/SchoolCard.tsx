import React from "react";
import { Link } from "react-router-dom";
import { Star, Heart } from "lucide-react";
import { School } from "@/data/mockData";
import { motion } from "framer-motion";

interface SchoolCardProps {
  school: School;
}

export function SchoolCard({ school }: SchoolCardProps) {
  return (
    <Link to={`/school/${school.id}`} className="group block">
      <motion.div
        whileHover={{ scale: 1.02 }}
        transition={{ duration: 0.2 }}
        className="relative"
      >
        <div className="aspect-[20/19] overflow-hidden rounded-xl bg-gray-200 relative">
          <img
            src={school.image}
            alt={school.name}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
          <button className="absolute top-3 right-3 p-2 rounded-full hover:bg-white/10 transition-colors">
             <Heart className="text-white fill-black/50 hover:fill-rose-500 hover:text-rose-500 transition-colors" size={24} />
          </button>
        </div>
        
        <div className="mt-3 space-y-1">
          <div className="flex justify-between items-start">
            <h3 className="font-semibold text-gray-900 group-hover:text-rose-600 transition-colors">
              {school.name}
            </h3>
            <div className="flex items-center gap-1">
              <Star size={14} className="fill-black text-black" />
              <span className="text-sm font-light">{school.rating}</span>
            </div>
          </div>
          <p className="text-gray-500 text-sm">{school.location}</p>
          <p className="text-gray-500 text-sm">{school.category}</p>
          <div className="mt-1 flex items-baseline gap-1">
             <span className="font-semibold text-gray-900">{school.priceRange}</span>
             <span className="text-gray-500 text-sm font-light">rating</span>
          </div>
        </div>
      </motion.div>
    </Link>
  );
}
