import { ChevronLeft, Clock, CheckCircle, XCircle } from "lucide-react";
import { Screen } from "../App";
import { BottomNav } from "./BottomNav";

interface OrdersScreenProps {
  onNavigate: (screen: Screen) => void;
}

export function OrdersScreen({ onNavigate }: OrdersScreenProps) {
  const orders = [
    {
      id: "#LAM12345",
      date: "25 Dec 2024, 14:30",
      status: "completed",
      items: [{ name: "LAMI Signature Latte", quantity: 1, price: 38000 }],
      total: 68000,
    },
    {
      id: "#LAM12344",
      date: "24 Dec 2024, 09:15",
      status: "completed",
      items: [
        { name: "Low Acid Americano", quantity: 2, price: 32000 },
        { name: "Ice Low Acid Latte", quantity: 1, price: 35000 },
      ],
      total: 99000,
    },
    {
      id: "#LAM12343",
      date: "23 Dec 2024, 16:45",
      status: "cancelled",
      items: [{ name: "Caramel Low Acid", quantity: 1, price: 40000 }],
      total: 45000,
    },
  ];

  return (
    <div className="min-h-screen bg-stone-50 pb-24">
      {/* Header */}
      <div className="bg-white p-6 shadow-sm">
        <div className="flex items-center gap-4">
          <button onClick={() => onNavigate("home")}>
            <ChevronLeft className="w-6 h-6 text-amber-900" />
          </button>
          <h2 className="text-amber-900">Order History</h2>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white px-6 pb-4 border-b border-stone-200">
        <div className="flex gap-4">
          <button className="pb-3 border-b-2 border-amber-800 text-amber-800">
            All Orders
          </button>
          <button className="pb-3 text-stone-500">Ongoing</button>
          <button className="pb-3 text-stone-500">Completed</button>
        </div>
      </div>

      <div className="p-6 space-y-4">
        {orders.map((order) => (
          <div key={order.id} className="bg-white rounded-2xl p-4 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-amber-900">{order.id}</p>
                <p className="text-stone-500 text-sm">{order.date}</p>
              </div>
              <div
                className={`flex items-center gap-2 px-3 py-1 rounded-full ${
                  order.status === "completed"
                    ? "bg-green-100 text-green-700"
                    : order.status === "ongoing"
                    ? "bg-amber-100 text-amber-700"
                    : "bg-red-100 text-red-700"
                }`}
              >
                {order.status === "completed" ? (
                  <>
                    <CheckCircle className="w-4 h-4" />
                    <span className="text-sm">Completed</span>
                  </>
                ) : order.status === "ongoing" ? (
                  <>
                    <Clock className="w-4 h-4" />
                    <span className="text-sm">Ongoing</span>
                  </>
                ) : (
                  <>
                    <XCircle className="w-4 h-4" />
                    <span className="text-sm">Cancelled</span>
                  </>
                )}
              </div>
            </div>

            <div className="space-y-2 mb-4">
              {order.items.map((item, idx) => (
                <div key={idx} className="flex justify-between text-sm">
                  <span className="text-stone-600">
                    {item.quantity}x {item.name}
                  </span>
                  <span className="text-stone-600">
                    Rp {(item.price * item.quantity).toLocaleString("id-ID")}
                  </span>
                </div>
              ))}
            </div>

            <div className="border-t border-stone-100 pt-3 flex items-center justify-between">
              <p className="text-stone-500">Total Payment</p>
              <p className="text-amber-900">
                Rp {order.total.toLocaleString("id-ID")}
              </p>
            </div>

            <div className="grid grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 gap-3 mt-4">
              <button className="py-2 border border-amber-800 text-amber-800 rounded-xl">
                View Details
              </button>
              {order.status === "completed" && (
                <button className="py-2 bg-amber-800 text-white rounded-xl">
                  Reorder
                </button>
              )}
              {order.status === "ongoing" && (
                <button
                  onClick={() => onNavigate("order-tracking")}
                  className="py-2 bg-amber-800 text-white rounded-xl"
                >
                  Track Order
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      <BottomNav currentScreen="orders" onNavigate={onNavigate} />
    </div>
  );
}
