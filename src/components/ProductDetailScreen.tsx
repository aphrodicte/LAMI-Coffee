import { ChevronLeft, Star, Heart, Minus, Plus } from "lucide-react";
import { Screen, Product, CartItem } from "../App";
import { useState } from "react";

interface ProductDetailScreenProps {
  product: Product;
  onNavigate: (screen: Screen) => void;
  onAddToCart: (item: CartItem) => void;
}

export function ProductDetailScreen({
  product,
  onNavigate,
  onAddToCart,
}: ProductDetailScreenProps) {
  const [temperature, setTemperature] = useState<"hot" | "ice">("hot");
  const [sweetness, setSweetness] = useState(50);
  const [size, setSize] = useState<"small" | "medium" | "large">("medium");
  const [quantity, setQuantity] = useState(1);

  const sizePrice = {
    small: 0,
    medium: 3000,
    large: 6000,
  };

  const totalPrice = (product.price + sizePrice[size]) * quantity;

  const handleAddToCart = () => {
    onAddToCart({
      product,
      temperature,
      sweetness,
      size,
      quantity,
    });
  };

  return (
    <div className="min-h-screen bg-stone-50 pb-24">
      {/* Header Image */}
      <div className="relative">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-80 object-cover"
        />
        <button
          onClick={() => onNavigate("home")}
          className="absolute top-6 left-6 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg"
        >
          <ChevronLeft className="w-6 h-6 text-amber-900" />
        </button>
        <button className="absolute top-6 right-6 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg">
          <Heart className="w-5 h-5 text-amber-900" />
        </button>
        {product.isLowAcid && (
          <div className="absolute bottom-4 left-6 bg-green-600 text-white px-4 py-2 rounded-xl">
            🌿 Low Acid Coffee
          </div>
        )}
      </div>

      {/* Product Info */}
      <div className="bg-white rounded-t-3xl -mt-6 relative z-10 p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <h2 className="text-amber-900 mb-2">{product.name}</h2>
            <div className="flex items-center gap-2 mb-2">
              <div className="flex items-center gap-1">
                <Star className="w-4 h-4 fill-amber-500 text-amber-500" />
                <span className="text-amber-800">{product.rating}</span>
              </div>
              <span className="text-stone-400">
                ({product.reviews} reviews)
              </span>
            </div>
          </div>
          <div className="text-right">
            <p className="text-amber-900">
              Rp {product.price.toLocaleString("id-ID")}
            </p>
          </div>
        </div>

        <p className="text-stone-600 mb-6">{product.description}</p>

        {/* Health Benefits */}
        <div className="bg-amber-50 rounded-2xl p-4 mb-6">
          <p className="text-amber-900 mb-3">Health Benefits:</p>
          <div className="grid grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {product.benefits.map((benefit, idx) => (
              <div key={idx} className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                <span className="text-stone-700 text-sm">{benefit}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Temperature */}
        <div className="mb-6">
          <p className="text-amber-900 mb-3">Temperature</p>
          <div className="flex gap-3">
            <button
              onClick={() => setTemperature("hot")}
              className={`flex-1 py-3 rounded-xl border-2 transition-all ${
                temperature === "hot"
                  ? "bg-amber-800 text-white border-amber-800"
                  : "bg-white text-amber-900 border-amber-200"
              }`}
            >
              ☕ Hot
            </button>
            <button
              onClick={() => setTemperature("ice")}
              className={`flex-1 py-3 rounded-xl border-2 transition-all ${
                temperature === "ice"
                  ? "bg-amber-800 text-white border-amber-800"
                  : "bg-white text-amber-900 border-amber-200"
              }`}
            >
              🧊 Ice
            </button>
          </div>
        </div>

        {/* Sweetness Level */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-3">
            <p className="text-amber-900">Sweetness Level</p>
            <span className="text-amber-700">{sweetness}%</span>
          </div>
          <input
            type="range"
            min="0"
            max="100"
            value={sweetness}
            onChange={(e) => setSweetness(Number(e.target.value))}
            className="w-full h-2 bg-amber-200 rounded-lg appearance-none cursor-pointer"
            style={{
              background: `linear-gradient(to right, #92400e 0%, #92400e ${sweetness}%, #e7e5e4 ${sweetness}%, #e7e5e4 100%)`,
            }}
          />
        </div>

        {/* Size */}
        <div className="mb-6">
          <p className="text-amber-900 mb-3">Size</p>
          <div className="flex gap-3">
            {(["small", "medium", "large"] as const).map((s) => (
              <button
                key={s}
                onClick={() => setSize(s)}
                className={`flex-1 py-3 rounded-xl border-2 transition-all ${
                  size === s
                    ? "bg-amber-800 text-white border-amber-800"
                    : "bg-white text-amber-900 border-amber-200"
                }`}
              >
                <div className="capitalize">{s}</div>
                {s !== "small" && (
                  <div className="text-xs mt-1">
                    +Rp {sizePrice[s].toLocaleString("id-ID")}
                  </div>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Quantity */}
        <div className="mb-6">
          <p className="text-amber-900 mb-3">Quantity</p>
          <div className="flex items-center gap-4">
            <button
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              className="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center"
            >
              <Minus className="w-5 h-5 text-amber-900" />
            </button>
            <span className="text-amber-900 min-w-[40px] text-center">
              {quantity}
            </span>
            <button
              onClick={() => setQuantity(quantity + 1)}
              className="w-10 h-10 bg-amber-800 rounded-full flex items-center justify-center"
            >
              <Plus className="w-5 h-5 text-white" />
            </button>
          </div>
        </div>

        {/* Customer Reviews */}
        <div className="border-t border-stone-200 pt-6">
          <p className="text-amber-900 mb-4">Customer Reviews</p>
          <div className="space-y-4">
            {[
              {
                name: "Michael Chen",
                rating: 5,
                comment:
                  "Amazing! No heartburn at all. Perfect for my sensitive stomach.",
              },
              {
                name: "Lisa Wong",
                rating: 5,
                comment:
                  "Best low acid coffee I've ever had. Rich flavor without the acidity!",
              },
            ].map((review, idx) => (
              <div key={idx} className="bg-stone-50 rounded-xl p-4">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-amber-900">{review.name}</p>
                  <div className="flex gap-1">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-4 h-4 fill-amber-500 text-amber-500"
                      />
                    ))}
                  </div>
                </div>
                <p className="text-stone-600 text-sm">{review.comment}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Add to Cart Button */}
      <div className="fixed bottom-0 left-0 right-0 bg-white p-6 shadow-lg">
        <div className="px-4 sm:px-6 lg:px-8 flex items-center gap-4">
          <div>
            <p className="text-stone-500 text-sm">Total Price</p>
            <p className="text-amber-900">
              Rp {totalPrice.toLocaleString("id-ID")}
            </p>
          </div>
          <button
            onClick={handleAddToCart}
            className="flex-1 bg-amber-800 text-white py-4 rounded-2xl shadow-lg hover:bg-amber-900 transition-colors"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
