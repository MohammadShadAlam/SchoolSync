import React, { useState } from "react";
import { schools } from "@/data/mockData";
import { SchoolCard } from "@/components/SchoolCard";
import { BookOpen, GraduationCap, Building2, Globe } from "lucide-react";
import { cn } from "@/utils/cn";

const categories = [
  { name: "All", icon: Building2 },
  { name: "CBSE", icon: BookOpen },
  { name: "ICSE", icon: GraduationCap },
  { name: "International", icon: Globe },
];

export function Home() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredSchools = activeCategory === "All"
    ? schools
    : schools.filter((school) => school.category === activeCategory || (activeCategory === "State Board" && school.category === "State Board"));

  return (
    <div className="pt-24 pb-16 min-h-screen">
      {/* Category Filter */}
      <div className="sticky top-20 z-40 bg-white/95 backdrop-blur-sm border-b border-gray-100 mb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-8 overflow-x-auto pb-4 pt-2 scrollbar-hide">
            {categories.map((cat) => (
              <button
                key={cat.name}
                onClick={() => setActiveCategory(cat.name)}
                className={cn(
                  "flex flex-col items-center gap-2 min-w-[64px] cursor-pointer group transition-all",
                  activeCategory === cat.name
                    ? "text-black border-b-2 border-black pb-2"
                    : "text-gray-500 hover:text-black hover:border-b-2 hover:border-gray-200 pb-2 border-transparent"
                )}
              >
                <cat.icon size={24} className={activeCategory === cat.name ? "text-rose-500" : "group-hover:text-black"} />
                <span className="text-xs font-medium whitespace-nowrap">{cat.name}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Listings Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {filteredSchools.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-10">
            {filteredSchools.map((school) => (
              <SchoolCard key={school.id} school={school} />
            ))}
          </div>
        ) : (
           <div className="text-center py-20">
             <h2 className="text-2xl font-semibold text-gray-900">No schools found</h2>
             <p className="text-gray-500 mt-2">Try changing the category or filters.</p>
           </div>
        )}
      </div>
    </div>
  );
}
