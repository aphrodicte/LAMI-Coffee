import { CheckCircle, Star } from 'lucide-react';
import { Screen } from '../App';
import { useState } from 'react';

interface OrderCompletionScreenProps {
  onNavigate: (screen: Screen) => void;
}

export function OrderCompletionScreen({ onNavigate }: OrderCompletionScreenProps) {
  const [rating, setRating] = useState(0);
  const [driverRating, setDriverRating] = useState(0);
  const [tip, setTip] = useState(0);

  const tipOptions = [0, 5000, 10000, 15000];

  return (
    <div className="min-h-screen bg-stone-50 pb-24">
      <div className="p-6 space-y-6">
        {/* Success Icon */}
        <div className="text-center pt-12 pb-6">
          <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-16 h-16 text-green-600" />
          </div>
          <h1 className="text-amber-900 mb-2">Order Delivered!</h1>
          <p className="text-stone-600">Hope you enjoy your coffee ☕</p>
        </div>

        {/* Order Summary */}
        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <p className="text-amber-900 mb-3">Order Summary</p>
          <div className="flex items-center gap-4 mb-4">
            <img
              src="https://images.unsplash.com/photo-1570968915860-54d5c301fa9f?w=400"
              alt="Coffee"
              className="w-16 h-16 rounded-xl object-cover"
            />
            <div className="flex-1">
              <p className="text-amber-900">LAMI Signature Latte</p>
              <p className="text-stone-500 text-sm">🧊 Ice • Medium • 50% sweet</p>
            </div>
            <p className="text-amber-800">Rp 38.000</p>
          </div>
          <div className="border-t border-stone-100 pt-3 space-y-2 text-sm">
            <div className="flex justify-between text-stone-600">
              <span>Subtotal</span>
              <span>Rp 41.000</span>
            </div>
            <div className="flex justify-between text-stone-600">
              <span>Delivery Fee</span>
              <span>Rp 5.000</span>
            </div>
            <div className="flex justify-between text-green-600">
              <span>Discount</span>
              <span>- Rp 15.000</span>
            </div>
            <div className="border-t border-stone-100 pt-2 flex justify-between">
              <p className="text-amber-900">Total Paid</p>
              <p className="text-amber-900">Rp 68.000</p>
            </div>
          </div>
        </div>

        {/* Rate Coffee */}
        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <p className="text-amber-900 mb-4 text-center">How was your coffee?</p>
          <div className="flex justify-center gap-2 mb-4">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                onClick={() => setRating(star)}
                className="transition-transform hover:scale-110"
              >
                <Star
                  className={`w-10 h-10 ${
                    star <= rating
                      ? 'fill-amber-500 text-amber-500'
                      : 'fill-stone-200 text-stone-200'
                  }`}
                />
              </button>
            ))}
          </div>
          <textarea
            placeholder="Share your experience with this coffee..."
            className="w-full px-4 py-3 rounded-xl bg-stone-50 border border-stone-200 focus:outline-none focus:border-amber-600 resize-none"
            rows={3}
          />
        </div>

        {/* Rate Driver */}
        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-amber-200 rounded-full flex items-center justify-center">
              <span className="text-amber-800">DV</span>
            </div>
            <div className="flex-1">
              <p className="text-amber-900">Rate David Wijaya</p>
              <p className="text-stone-500 text-sm">How was your delivery experience?</p>
            </div>
          </div>
          <div className="flex justify-center gap-2">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                onClick={() => setDriverRating(star)}
                className="transition-transform hover:scale-110"
              >
                <Star
                  className={`w-8 h-8 ${
                    star <= driverRating
                      ? 'fill-amber-500 text-amber-500'
                      : 'fill-stone-200 text-stone-200'
                  }`}
                />
              </button>
            ))}
          </div>
        </div>

        {/* Tip Driver */}
        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <p className="text-amber-900 mb-4">Give a tip to driver (Optional)</p>
          <div className="grid grid-cols-4 gap-3">
            {tipOptions.map((amount) => (
              <button
                key={amount}
                onClick={() => setTip(amount)}
                className={`py-3 rounded-xl border-2 transition-all ${
                  tip === amount
                    ? 'bg-amber-800 text-white border-amber-800'
                    : 'bg-white text-amber-900 border-amber-200'
                }`}
              >
                {amount === 0 ? 'No Tip' : `Rp ${(amount / 1000)}k`}
              </button>
            ))}
          </div>
        </div>

        {/* Buttons */}
        <div className="space-y-3">
          <button
            onClick={() => onNavigate('home')}
            className="w-full bg-amber-800 text-white py-4 rounded-2xl shadow-lg hover:bg-amber-900 transition-colors"
          >
            Submit & Back to Home
          </button>
          <button
            onClick={() => onNavigate('orders')}
            className="w-full bg-white text-amber-800 py-4 rounded-2xl border-2 border-amber-200 hover:border-amber-600 transition-colors"
          >
            View Order History
          </button>
        </div>
      </div>
    </div>
  );
}
