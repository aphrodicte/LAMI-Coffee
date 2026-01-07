import {
  ChevronLeft,
  Wallet,
  CreditCard,
  Building2,
  Check,
} from "lucide-react";
import { Screen } from "../App";
import { useState } from "react";

interface PaymentScreenProps {
  onNavigate: (screen: Screen) => void;
}

export function PaymentScreen({ onNavigate }: PaymentScreenProps) {
  const [selectedMethod, setSelectedMethod] = useState("gopay");

  const paymentMethods = [
    {
      id: "gopay",
      name: "GoPay",
      icon: Wallet,
      color: "bg-blue-100 text-blue-800",
    },
    {
      id: "ovo",
      name: "OVO",
      icon: Wallet,
      color: "bg-purple-100 text-purple-800",
    },
    {
      id: "dana",
      name: "DANA",
      icon: Wallet,
      color: "bg-cyan-100 text-cyan-800",
    },
    {
      id: "card",
      name: "Credit/Debit Card",
      icon: CreditCard,
      color: "bg-green-100 text-green-800",
    },
    {
      id: "bank",
      name: "Bank Transfer",
      icon: Building2,
      color: "bg-orange-100 text-orange-800",
    },
  ];

  const total = 68000;

  return (
    <div className="min-h-screen bg-stone-50 pb-32">
      {/* Header */}
      <div className="bg-white p-6 shadow-sm">
        <div className="flex items-center gap-4">
          <button onClick={() => onNavigate("delivery")}>
            <ChevronLeft className="w-6 h-6 text-amber-900" />
          </button>
          <h2 className="text-amber-900">Payment Method</h2>
        </div>
      </div>

      <div className="p-6 space-y-6">
        {/* Payment Summary */}
        <div className="bg-gradient-to-br from-amber-800 to-amber-900 rounded-2xl p-6 shadow-lg text-white">
          <p className="text-amber-100 mb-2">Total Payment</p>
          <h1>Rp {total.toLocaleString("id-ID")}</h1>
        </div>

        {/* Payment Methods */}
        <div>
          <p className="text-amber-900 mb-4">Select Payment Method</p>

          <div className="space-y-3">
            {paymentMethods.map((method) => {
              const Icon = method.icon;
              return (
                <div
                  key={method.id}
                  onClick={() => setSelectedMethod(method.id)}
                  className={`bg-white rounded-2xl p-4 shadow-sm cursor-pointer border-2 transition-all ${
                    selectedMethod === method.id
                      ? "border-amber-600"
                      : "border-transparent"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-12 h-12 rounded-full flex items-center justify-center ${method.color}`}
                      >
                        <Icon className="w-6 h-6" />
                      </div>
                      <p className="text-amber-900">{method.name}</p>
                    </div>
                    {selectedMethod === method.id && (
                      <div className="w-6 h-6 bg-amber-600 rounded-full flex items-center justify-center">
                        <Check className="w-4 h-4 text-white" />
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Order Details */}
        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <p className="text-amber-900 mb-4">Order Details</p>

          <div className="space-y-3 text-sm">
            <div className="flex justify-between text-stone-600">
              <span>LAMI Signature Latte (Medium, Ice)</span>
              <span>Rp 38.000</span>
            </div>
            <div className="flex justify-between text-stone-600">
              <span>Size Upgrade</span>
              <span>Rp 3.000</span>
            </div>
            <div className="flex justify-between text-stone-600">
              <span>Subtotal</span>
              <span>Rp 41.000</span>
            </div>
            <div className="flex justify-between text-stone-600">
              <span>Delivery Fee</span>
              <span>Rp 5.000</span>
            </div>
            <div className="flex justify-between text-green-600">
              <span>Voucher Discount</span>
              <span>- Rp 15.000</span>
            </div>
            <div className="border-t border-stone-200 pt-3 flex justify-between">
              <p className="text-amber-900">Total</p>
              <p className="text-amber-900">
                Rp {total.toLocaleString("id-ID")}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Pay Now Button */}
      <div className="fixed bottom-0 left-0 right-0 bg-white p-6 shadow-lg">
        <div className="px-4 sm:px-6 lg:px-8">
          <button
            onClick={() => onNavigate("order-tracking")}
            className="w-full bg-amber-800 text-white py-4 rounded-2xl shadow-lg hover:bg-amber-900 transition-colors"
          >
            Pay Now - Rp {total.toLocaleString("id-ID")}
          </button>
        </div>
      </div>
    </div>
  );
}
