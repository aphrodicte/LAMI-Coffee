import {
  ChevronLeft,
  MapPin,
  Clock,
  Home as HomeIcon,
  Briefcase,
} from "lucide-react";
import { Screen } from "../App";

interface DeliveryScreenProps {
  onNavigate: (screen: Screen) => void;
}

export function DeliveryScreen({ onNavigate }: DeliveryScreenProps) {
  return (
    <div className="min-h-screen bg-stone-50 pb-32">
      {/* Header */}
      <div className="bg-white p-6 shadow-sm">
        <div className="flex items-center gap-4">
          <button onClick={() => onNavigate("cart")}>
            <ChevronLeft className="w-6 h-6 text-amber-900" />
          </button>
          <h2 className="text-amber-900">Delivery Location</h2>
        </div>
      </div>

      {/* Map */}
      <div className="relative">
        <div className="h-64 bg-gradient-to-br from-amber-100 to-stone-200 flex items-center justify-center">
          <div className="text-center">
            <MapPin className="w-12 h-12 text-amber-800 mx-auto mb-2" />
            <p className="text-stone-600">Map View</p>
            <p className="text-stone-500 text-sm">
              Jl. Sudirman No. 123, Jakarta
            </p>
          </div>
        </div>
        <button className="absolute top-4 right-4 bg-white px-4 py-2 rounded-full shadow-lg text-amber-800">
          Change Location
        </button>
      </div>

      <div className="p-6 space-y-4">
        {/* Delivery Time */}
        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center">
              <Clock className="w-5 h-5 text-amber-800" />
            </div>
            <div>
              <p className="text-amber-900">Estimated Delivery</p>
              <p className="text-stone-600 text-sm">20-30 minutes</p>
            </div>
          </div>
        </div>

        {/* Saved Addresses */}
        <div>
          <p className="text-amber-900 mb-3">Saved Addresses</p>

          <div className="space-y-3">
            <div className="bg-white rounded-2xl p-4 shadow-sm border-2 border-amber-600">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center">
                  <HomeIcon className="w-5 h-5 text-amber-800" />
                </div>
                <div className="flex-1">
                  <p className="text-amber-900 mb-1">Home</p>
                  <p className="text-stone-600 text-sm">
                    Jl. Sudirman No. 123, Blok A No. 45
                    <br />
                    Jakarta Selatan, DKI Jakarta 12190
                  </p>
                  <p className="text-stone-500 text-sm mt-2">
                    Sarah Anderson • +62 812-3456-7890
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-4 shadow-sm">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-stone-100 rounded-full flex items-center justify-center">
                  <Briefcase className="w-5 h-5 text-stone-600" />
                </div>
                <div className="flex-1">
                  <p className="text-amber-900 mb-1">Office</p>
                  <p className="text-stone-600 text-sm">
                    Menara Sudirman Lt. 15
                    <br />
                    Jakarta Pusat, DKI Jakarta 10220
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Add New Address */}
        <button className="w-full bg-amber-100 text-amber-800 py-4 rounded-2xl border-2 border-dashed border-amber-300">
          + Add New Address
        </button>

        {/* Delivery Notes */}
        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <p className="text-amber-900 mb-3">Delivery Notes (Optional)</p>
          <textarea
            placeholder="E.g., Ring the doorbell, Leave at door..."
            className="w-full px-4 py-3 rounded-xl bg-stone-50 border border-stone-200 focus:outline-none focus:border-amber-600 resize-none"
            rows={3}
          />
        </div>
      </div>

      {/* Continue Button */}
      <div className="fixed bottom-0 left-0 right-0 bg-white p-6 shadow-lg">
        <div className="px-4 sm:px-6 lg:px-8">
          <button
            onClick={() => onNavigate("payment")}
            className="w-full bg-amber-800 text-white py-4 rounded-2xl shadow-lg hover:bg-amber-900 transition-colors"
          >
            Continue to Payment
          </button>
        </div>
      </div>
    </div>
  );
}
