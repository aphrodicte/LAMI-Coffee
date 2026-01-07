import { ChevronLeft, Phone, MessageCircle, MapPin, Clock, CheckCircle, Package } from 'lucide-react';
import { Screen } from '../App';

interface OrderTrackingScreenProps {
  onNavigate: (screen: Screen) => void;
}

export function OrderTrackingScreen({ onNavigate }: OrderTrackingScreenProps) {
  return (
    <div className="min-h-screen bg-stone-50 pb-24">
      {/* Header */}
      <div className="bg-white p-6 shadow-sm">
        <div className="flex items-center gap-4">
          <button onClick={() => onNavigate('home')}>
            <ChevronLeft className="w-6 h-6 text-amber-900" />
          </button>
          <h2 className="text-amber-900">Track Order</h2>
        </div>
      </div>

      <div className="p-6 space-y-6">
        {/* Order Status */}
        <div className="bg-gradient-to-br from-amber-800 to-amber-900 rounded-2xl p-6 shadow-lg text-white">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-amber-100 mb-1">Order ID: #LAM12345</p>
              <p className="text-white">On The Way</p>
            </div>
            <div className="w-12 h-12 bg-amber-600 rounded-full flex items-center justify-center">
              <Package className="w-6 h-6 text-white" />
            </div>
          </div>
          <div className="flex items-center gap-2 text-amber-100">
            <Clock className="w-4 h-4" />
            <span>Estimated arrival: 15-20 minutes</span>
          </div>
        </div>

        {/* Map */}
        <div className="bg-white rounded-2xl overflow-hidden shadow-sm">
          <div className="h-64 bg-gradient-to-br from-amber-100 to-stone-200 flex items-center justify-center relative">
            <div className="text-center">
              <MapPin className="w-12 h-12 text-amber-800 mx-auto mb-2" />
              <p className="text-stone-600">Live Tracking</p>
              <p className="text-stone-500 text-sm">Driver is 2.5 km away</p>
            </div>
          </div>
        </div>

        {/* Driver Info */}
        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <p className="text-amber-900 mb-4">Your Driver</p>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-amber-200 rounded-full flex items-center justify-center">
                <span className="text-amber-800">DV</span>
              </div>
              <div>
                <p className="text-amber-900">David Wijaya</p>
                <p className="text-stone-600 text-sm">⭐ 4.9 (256 trips)</p>
                <p className="text-stone-500 text-sm">🏍️ B 1234 XYZ</p>
              </div>
            </div>
            <div className="flex gap-2">
              <button className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                <Phone className="w-5 h-5 text-green-700" />
              </button>
              <button className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                <MessageCircle className="w-5 h-5 text-blue-700" />
              </button>
            </div>
          </div>
        </div>

        {/* Order Timeline */}
        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <p className="text-amber-900 mb-4">Order Status</p>
          
          <div className="space-y-6">
            <div className="flex gap-4">
              <div className="flex flex-col items-center">
                <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center">
                  <CheckCircle className="w-5 h-5 text-white" />
                </div>
                <div className="w-0.5 h-12 bg-green-600"></div>
              </div>
              <div className="flex-1 -mt-1">
                <p className="text-amber-900">Order Confirmed</p>
                <p className="text-stone-500 text-sm">14:30</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex flex-col items-center">
                <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center">
                  <CheckCircle className="w-5 h-5 text-white" />
                </div>
                <div className="w-0.5 h-12 bg-green-600"></div>
              </div>
              <div className="flex-1 -mt-1">
                <p className="text-amber-900">Coffee Prepared</p>
                <p className="text-stone-500 text-sm">14:35</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex flex-col items-center">
                <div className="w-8 h-8 bg-amber-600 rounded-full flex items-center justify-center animate-pulse">
                  <div className="w-3 h-3 bg-white rounded-full"></div>
                </div>
                <div className="w-0.5 h-12 bg-stone-200"></div>
              </div>
              <div className="flex-1 -mt-1">
                <p className="text-amber-900">On Delivery</p>
                <p className="text-stone-500 text-sm">14:42 - In Progress</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex flex-col items-center">
                <div className="w-8 h-8 bg-stone-200 rounded-full flex items-center justify-center">
                  <div className="w-3 h-3 bg-stone-400 rounded-full"></div>
                </div>
              </div>
              <div className="flex-1 -mt-1">
                <p className="text-stone-400">Delivered</p>
                <p className="text-stone-400 text-sm">Pending...</p>
              </div>
            </div>
          </div>
        </div>

        {/* Order Items */}
        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <p className="text-amber-900 mb-4">Order Details</p>
          <div className="flex items-center gap-4">
            <img
              src="https://images.unsplash.com/photo-1570968915860-54d5c301fa9f?w=400"
              alt="Coffee"
              className="w-16 h-16 rounded-xl object-cover"
            />
            <div className="flex-1">
              <p className="text-amber-900">LAMI Signature Latte</p>
              <p className="text-stone-500 text-sm">🧊 Ice • Medium • 50% sweet</p>
            </div>
            <p className="text-amber-800">x1</p>
          </div>
        </div>

        {/* Contact Support */}
        <button className="w-full bg-amber-100 text-amber-800 py-4 rounded-2xl border border-amber-300">
          Need Help? Contact Support
        </button>
      </div>
    </div>
  );
}
