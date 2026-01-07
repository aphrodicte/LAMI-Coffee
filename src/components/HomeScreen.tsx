import {
  Home,
  Ticket,
  ShoppingBag,
  User,
  Search,
  MapPin,
  Star,
} from "lucide-react";
import { Screen, Product } from "../App";
import { BottomNav } from "./BottomNav";

interface HomeScreenProps {
  onNavigate: (screen: Screen) => void;
  onSelectProduct: (product: Product) => void;
}

const products: Product[] = [
  {
    id: "1",
    name: "LAMI Milk Coffee",
    price: 30000,
    image: "src/components/assets/milk-coffee.png",
    rating: 4.8,
    reviews: 124,
    isLowAcid: true,
    category: "Ice",
    description:
      "Rich and smooth americano made from specially selected low-acid beans, perfect for sensitive stomachs.",
    benefits: [
      "Gentle on stomach",
      "Rich coffee flavor",
      "No heartburn",
      "High antioxidants",
    ],
  },
  {
    id: "2",
    name: "LAMI Latte",
    price: 30000,
    image: "src/components/assets/latte.png",
    rating: 4.9,
    reviews: 203,
    isLowAcid: true,
    category: "Signature",
    description:
      "Our signature creamy latte with premium low-acid coffee and silky steamed milk.",
    benefits: [
      "Creamy texture",
      "Low acidity",
      "Premium beans",
      "Perfect balance",
    ],
  },
  {
    id: "3",
    name: "LAMI Americano",
    price: 30000,
    image: "src/components/assets/americano.png",
    rating: 4.7,
    reviews: 156,
    isLowAcid: true,
    category: "Ice",
    description:
      "Refreshing iced latte with our special low-acid blend and fresh milk.",
    benefits: [
      "Refreshing",
      "Smooth finish",
      "Less acidic",
      "Great for daily drink",
    ],
  },
  {
    id: "4",
    name: "LAMI Caramel",
    price: 30000,
    image: "src/components/assets/caramel.png",
    rating: 4.9,
    reviews: 187,
    isLowAcid: true,
    category: "Signature",
    description:
      "Indulgent caramel coffee made with low-acid beans for a guilt-free treat.",
    benefits: [
      "Sweet and smooth",
      "Stomach-friendly",
      "Premium caramel",
      "Low acidity",
    ],
  },
];

export function HomeScreen({ onNavigate, onSelectProduct }: HomeScreenProps) {
  const handleProductClick = (product: Product) => {
    onSelectProduct(product);
    onNavigate("product-detail");
  };

  return (
    <div className="min-h-screen bg-stone-50 pb-24">
      {/* Header */}
      <div className="bg-gradient-to-br from-amber-800 to-amber-900 px-6 pt-12 pb-8 rounded-b-3xl shadow-lg">
        <div className="flex items-center justify-between mb-6">
          <div>
            <p className="text-amber-100">Good Morning ☕</p>
            <h2 className="text-white">Sarah Anderson</h2>
          </div>
          <div className="w-12 h-12 bg-amber-600 rounded-full flex items-center justify-center">
            <User className="w-6 h-6 text-white" />
          </div>
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-amber-700" />
          <input
            type="text"
            placeholder="Search low acid coffee..."
            className="w-full pl-12 pr-4 py-3 rounded-2xl bg-white text-amber-900 placeholder-amber-400 focus:outline-none"
          />
        </div>

        {/* Location */}
        <div className="flex items-center gap-2 mt-4 text-amber-100">
          <MapPin className="w-4 h-4" />
          <span>Deliver to: Home - Jl. Sudirman No. 123</span>
        </div>
      </div>

      {/* Promo Banner */}
      <div className="px-6 -mt-4">
        <div className="bg-gradient-to-r from-amber-600 to-amber-700 rounded-2xl p-5 shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-amber-100 mb-1">Special Offer!</p>
              <p className="text-white">30% OFF Low Acid Series</p>
            </div>
            <Ticket className="w-12 h-12 text-amber-200" />
          </div>
        </div>
      </div>

      {/* Categories */}
      <div className="px-6 mt-6">
        <div className="flex gap-3 overflow-x-auto pb-2">
          {["All", "Hot", "Ice", "Signature", "Low Acid"].map((cat) => (
            <button
              key={cat}
              className={`px-5 py-2 rounded-full whitespace-nowrap ${
                cat === "All"
                  ? "bg-amber-800 text-white"
                  : "bg-white text-amber-900 border border-amber-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Featured Section */}
      <div className="px-6 mt-6">
        <h3 className="text-amber-900 mb-4">Featured Low Acid Coffee</h3>

        <div className="grid grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 gap-4">
          {products.map((product) => (
            <div
              key={product.id}
              onClick={() => handleProductClick(product)}
              className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-lg transition-shadow cursor-pointer"
            >
              <div className="relative">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-36 object-cover"
                />
                {product.isLowAcid && (
                  <div className="absolute top-2 right-2 bg-green-600 text-white px-2 py-1 rounded-lg text-xs">
                    Low Acid
                  </div>
                )}
              </div>
              <div className="p-3">
                <p className="text-amber-900 mb-1 line-clamp-2">
                  {product.name}
                </p>
                <div className="flex items-center gap-1 mb-2">
                  <Star className="w-3 h-3 fill-amber-500 text-amber-500" />
                  <span className="text-amber-700 text-xs">
                    {product.rating}
                  </span>
                  <span className="text-stone-400 text-xs">
                    ({product.reviews})
                  </span>
                </div>
                <p className="text-amber-800">
                  Rp {product.price.toLocaleString("id-ID")}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <BottomNav currentScreen="home" onNavigate={onNavigate} />
    </div>
  );
}
