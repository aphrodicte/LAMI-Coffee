import { ChevronLeft, Ticket, Trash2 } from "lucide-react";
import { Screen, CartItem } from "../App";

interface CartScreenProps {
  cart: CartItem[];
  onNavigate: (screen: Screen) => void;
}

export function CartScreen({ cart, onNavigate }: CartScreenProps) {
  const subtotal = cart.reduce((sum, item) => {
    const sizePrice = { small: 0, medium: 3000, large: 6000 };
    return sum + (item.product.price + sizePrice[item.size]) * item.quantity;
  }, 0);

  const deliveryFee = 5000;
  const discount = 15000;
  const total = subtotal + deliveryFee - discount;

  return (
    <div className="min-h-screen bg-stone-50 pb-32">
      {/* Header */}
      <div className="bg-white p-6 shadow-sm">
        <div className="flex items-center gap-4">
          <button onClick={() => onNavigate("home")}>
            <ChevronLeft className="w-6 h-6 text-amber-900" />
          </button>
          <h2 className="text-amber-900">My Cart</h2>
        </div>
      </div>

      <div className="p-6 space-y-6">
        {/* Cart Items */}
        <div className="space-y-4">
          {cart.map((item, idx) => (
            <div key={idx} className="bg-white rounded-2xl p-4 shadow-sm">
              <div className="flex gap-4">
                <img
                  src={item.product.image}
                  alt={item.product.name}
                  className="w-20 h-20 rounded-xl object-cover"
                />
                <div className="flex-1">
                  <p className="text-amber-900 mb-1">{item.product.name}</p>
                  <p className="text-stone-500 text-sm mb-2">
                    {item.temperature === "hot" ? "☕ Hot" : "🧊 Ice"} •{" "}
                    {item.size} • {item.sweetness}% sweet
                  </p>
                  <p className="text-amber-800">
                    Rp {item.product.price.toLocaleString("id-ID")}
                  </p>
                </div>
                <button className="self-start">
                  <Trash2 className="w-5 h-5 text-red-500" />
                </button>
              </div>
              <div className="flex items-center justify-between mt-3 pt-3 border-t border-stone-100">
                <p className="text-stone-600">Quantity: {item.quantity}</p>
                <p className="text-amber-900">
                  Rp{" "}
                  {(
                    (item.product.price +
                      (item.size === "medium"
                        ? 3000
                        : item.size === "large"
                        ? 6000
                        : 0)) *
                    item.quantity
                  ).toLocaleString("id-ID")}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Voucher */}
        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center">
                <Ticket className="w-5 h-5 text-amber-800" />
              </div>
              <div>
                <p className="text-amber-900">Voucher Applied</p>
                <p className="text-green-600 text-sm">
                  NEWUSER30 - Save Rp 15.000
                </p>
              </div>
            </div>
            <button
              onClick={() => onNavigate("voucher")}
              className="text-amber-700"
            >
              Change
            </button>
          </div>
        </div>

        {/* Price Breakdown */}
        <div className="bg-white rounded-2xl p-4 shadow-sm space-y-3">
          <p className="text-amber-900 mb-3">Order Summary</p>

          <div className="flex justify-between text-stone-600">
            <span>Subtotal</span>
            <span>Rp {subtotal.toLocaleString("id-ID")}</span>
          </div>

          <div className="flex justify-between text-stone-600">
            <span>Delivery Fee</span>
            <span>Rp {deliveryFee.toLocaleString("id-ID")}</span>
          </div>

          <div className="flex justify-between text-green-600">
            <span>Discount</span>
            <span>- Rp {discount.toLocaleString("id-ID")}</span>
          </div>

          <div className="border-t border-stone-200 pt-3 flex justify-between">
            <p className="text-amber-900">Total</p>
            <p className="text-amber-900">Rp {total.toLocaleString("id-ID")}</p>
          </div>
        </div>
      </div>

      {/* Checkout Button */}
      <div className="fixed bottom-0 left-0 right-0 bg-white p-6 shadow-lg">
        <div className="px-4 sm:px-6 lg:px-8">
          <button
            onClick={() => onNavigate("delivery")}
            className="w-full bg-amber-800 text-white py-4 rounded-2xl shadow-lg hover:bg-amber-900 transition-colors"
          >
            Proceed to Checkout
          </button>
        </div>
      </div>
    </div>
  );
}
