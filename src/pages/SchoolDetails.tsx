import React from "react";
import { useParams } from "react-router-dom";
import { schools, products } from "@/data/mockData";
import { ProductCard } from "@/components/ProductCard";
import { Star, MapPin, Share, Heart, CheckCircle } from "lucide-react";

export function SchoolDetails() {
  const { id } = useParams<{ id: string }>();
  const school = schools.find((s) => s.id === id);

  if (!school) {
    return <div className="pt-32 text-center text-xl">School not found</div>;
  }

  const schoolProducts = products.filter(
    (p) => p.schoolId === school.id || !p.schoolId
  ).slice(0, 4); // Just showing a mix for demo

  return (
    <div className="pt-24 pb-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">{school.name}</h1>
        <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600">
          <div className="flex items-center gap-1">
             <Star size={16} className="text-rose-500 fill-rose-500" />
             <span className="font-medium text-black">{school.rating}</span>
             <span className="underline">({school.reviews} reviews)</span>
          </div>
          <span className="hidden md:inline">•</span>
          <div className="flex items-center gap-1">
             <MapPin size={16} />
             <span className="underline font-medium text-black">{school.location}</span>
          </div>
          
          <div className="ml-auto flex gap-4">
             <button className="flex items-center gap-2 hover:bg-gray-100 px-3 py-2 rounded-lg transition-colors">
                <Share size={16} />
                <span className="underline font-medium">Share</span>
             </button>
             <button className="flex items-center gap-2 hover:bg-gray-100 px-3 py-2 rounded-lg transition-colors">
                <Heart size={16} />
                <span className="underline font-medium">Save</span>
             </button>
          </div>
        </div>
      </div>

      {/* Image Grid - Airbnb Style (Simplified to 1 hero image for now) */}
      <div className="rounded-2xl overflow-hidden aspect-[16/7] md:aspect-[16/6] bg-gray-200 mb-10 relative">
        <img src={school.image} alt={school.name} className="w-full h-full object-cover" />
        <button className="absolute bottom-4 right-4 bg-white border border-black px-4 py-2 rounded-lg font-medium text-sm hover:bg-gray-100 transition-colors shadow-sm">
           Show all photos
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
        {/* Main Content */}
        <div className="md:col-span-2 space-y-8">
           <div className="pb-8 border-b border-gray-200">
              <h2 className="text-2xl font-semibold mb-4">About {school.name}</h2>
              <p className="text-gray-600 leading-relaxed">{school.description}</p>
           </div>

           <div className="pb-8 border-b border-gray-200">
              <h2 className="text-2xl font-semibold mb-4">What this place offers</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                 {school.facilities.map(facility => (
                    <div key={facility} className="flex items-center gap-3">
                       <CheckCircle size={20} className="text-gray-600" />
                       <span className="text-gray-700">{facility}</span>
                    </div>
                 ))}
              </div>
           </div>
           
           {/* Essentials Section */}
           <div>
              <h2 className="text-2xl font-semibold mb-6">School Essentials</h2>
              <p className="text-gray-600 mb-6">Get uniforms, books, and stationery directly from our partners.</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                 {schoolProducts.map(product => (
                    <ProductCard key={product.id} product={product} />
                 ))}
              </div>
           </div>
        </div>

        {/* Sidebar Sticky */}
        <div className="relative">
           <div className="sticky top-28 border border-gray-200 rounded-xl p-6 shadow-xl bg-white">
              <div className="flex justify-between items-start mb-4">
                 <div className="space-y-1">
                    <span className="text-2xl font-bold">Contact for Admission</span>
                    <p className="text-gray-500 text-sm">Session 2024-25</p>
                 </div>
              </div>
              
              <div className="space-y-4">
                 <button className="w-full bg-rose-600 text-white py-3 rounded-lg font-semibold hover:bg-rose-700 transition-colors">
                    Request Callback
                 </button>
                 <button className="w-full border border-black py-3 rounded-lg font-semibold hover:bg-gray-50 transition-colors">
                    Download Brochure
                 </button>
              </div>
              
              <div className="mt-4 text-center">
                 <span className="text-sm text-gray-500">You won't be charged yet</span>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
