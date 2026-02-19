
export interface School {
  id: string;
  name: string;
  location: string;
  rating: number;
  reviews: number;
  priceRange: string;
  image: string;
  category: "CBSE" | "ICSE" | "State Board" | "International";
  description: string;
  facilities: string[];
}

export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  schoolId?: string; // If specific to a school
  category: "Book" | "Uniform" | "Stationery";
}

export const schools: School[] = [
  {
    id: "1",
    name: "Loyola High School",
    location: "Kurji, Patna",
    rating: 4.8,
    reviews: 320,
    priceRange: "₹₹₹",
    image: "https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    category: "ICSE",
    description: "One of the premier institutions in Patna offering holistic education.",
    facilities: ["Smart Classrooms", "Swimming Pool", "Library", "Science Labs"],
  },
  {
    id: "2",
    name: "St. Michael's High School",
    location: "Digha Ghat, Patna",
    rating: 4.9,
    reviews: 450,
    priceRange: "₹₹₹",
    image: "https://images.unsplash.com/photo-1588072432836-e10032774350?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    category: "CBSE",
    description: "A heritage school known for academic excellence and sports.",
    facilities: ["Cricket Ground", "Auditorium", "Computer Labs", "Transport"],
  },
  {
    id: "3",
    name: "Notre Dame Academy",
    location: "Patliputra, Patna",
    rating: 4.7,
    reviews: 280,
    priceRange: "₹₹₹",
    image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    category: "CBSE",
    description: "Empowering girls through quality education and character building.",
    facilities: ["Music Room", "Dance Studio", "Basketball Court", "Library"],
  },
  {
    id: "4",
    name: "Don Bosco Academy",
    location: "Patliputra, Patna",
    rating: 4.6,
    reviews: 210,
    priceRange: "₹₹",
    image: "https://images.unsplash.com/photo-1596496050827-8299e0220de1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    category: "ICSE",
    description: "Focused on discipline and academic rigor.",
    facilities: ["Playground", "Labs", "Canteen", "Bus Service"],
  },
  {
    id: "5",
    name: "Delhi Public School",
    location: "Danapur, Patna",
    rating: 4.5,
    reviews: 300,
    priceRange: "₹₹₹₹",
    image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    category: "CBSE",
    description: "World-class infrastructure and modern teaching methodologies.",
    facilities: ["Swimming Pool", "Horse Riding", "Robotics Lab", "AC Classrooms"],
  },
  {
    id: "6",
    name: "Baldwin Academy",
    location: "Boring Road, Patna",
    rating: 4.3,
    reviews: 150,
    priceRange: "₹₹",
    image: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    category: "CBSE",
    description: "Affordable quality education in the heart of the city.",
    facilities: ["Library", "Computer Lab", "Transport"],
  },
];

export const products: Product[] = [
  {
    id: "101",
    name: "Class 10 Science Textbook (NCERT)",
    price: 150,
    image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    category: "Book",
  },
  {
    id: "102",
    name: "Loyola High School Uniform Shirt",
    price: 450,
    image: "https://images.unsplash.com/photo-1604671801908-6f0c6a092c05?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    schoolId: "1",
    category: "Uniform",
  },
  {
    id: "103",
    name: "St. Michael's School Bag",
    price: 899,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    schoolId: "2",
    category: "Stationery",
  },
  {
    id: "104",
    name: "Geometry Box Set",
    price: 120,
    image: "https://images.unsplash.com/photo-1616422306714-368731b54a2a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    category: "Stationery",
  },
  {
    id: "105",
    name: "Spiral Notebook (Pack of 6)",
    price: 300,
    image: "https://images.unsplash.com/photo-1531346878377-a513bc951a46?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    category: "Stationery",
  },
  {
    id: "106",
    name: "Notre Dame Blazer",
    price: 1200,
    image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    schoolId: "3",
    category: "Uniform",
  },
];
