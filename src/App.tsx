import { useState } from "react";
import { LoginScreen } from "./components/LoginScreen";
import { RegisterScreen } from "./components/RegisterScreen";
import { HomeScreen } from "./components/HomeScreen";
import { ProductDetailScreen } from "./components/ProductDetailScreen";
import { CartScreen } from "./components/CartScreen";
import { DeliveryScreen } from "./components/DeliveryScreen";
import { PaymentScreen } from "./components/PaymentScreen";
import { OrderTrackingScreen } from "./components/OrderTrackingScreen";
import { OrderCompletionScreen } from "./components/OrderCompletionScreen";
import { AccountScreen } from "./components/AccountScreen";
import { VoucherScreen } from "./components/VoucherScreen";
import { OrdersScreen } from "./components/OrdersScreen";

export type Screen =
  | "login"
  | "register"
  | "home"
  | "product-detail"
  | "cart"
  | "delivery"
  | "payment"
  | "order-tracking"
  | "order-completion"
  | "account"
  | "voucher"
  | "orders";

export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  rating: number;
  reviews: number;
  isLowAcid: boolean;
  category: string;
  description: string;
  benefits: string[];
}

export interface CartItem {
  product: Product;
  temperature: "hot" | "ice";
  sweetness: number;
  size: "small" | "medium" | "large";
  quantity: number;
}

function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>("login");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);

  const handleLogin = () => {
    setIsLoggedIn(true);
    setCurrentScreen("home");
  };

  const handleAddToCart = (item: CartItem) => {
    setCart([...cart, item]);
    setCurrentScreen("cart");
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case "login":
        return (
          <LoginScreen onNavigate={setCurrentScreen} onLogin={handleLogin} />
        );
      case "register":
        return <RegisterScreen onNavigate={setCurrentScreen} />;
      case "home":
        return (
          <HomeScreen
            onNavigate={setCurrentScreen}
            onSelectProduct={setSelectedProduct}
          />
        );
      case "product-detail":
        return (
          <ProductDetailScreen
            product={selectedProduct!}
            onNavigate={setCurrentScreen}
            onAddToCart={handleAddToCart}
          />
        );
      case "cart":
        return <CartScreen cart={cart} onNavigate={setCurrentScreen} />;
      case "delivery":
        return <DeliveryScreen onNavigate={setCurrentScreen} />;
      case "payment":
        return <PaymentScreen onNavigate={setCurrentScreen} />;
      case "order-tracking":
        return <OrderTrackingScreen onNavigate={setCurrentScreen} />;
      case "order-completion":
        return <OrderCompletionScreen onNavigate={setCurrentScreen} />;
      case "account":
        return <AccountScreen onNavigate={setCurrentScreen} />;
      case "voucher":
        return <VoucherScreen onNavigate={setCurrentScreen} />;
      case "orders":
        return <OrdersScreen onNavigate={setCurrentScreen} />;
      default:
        return (
          <HomeScreen
            onNavigate={setCurrentScreen}
            onSelectProduct={setSelectedProduct}
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-stone-50 sm:p-6">
      <div
        className="mx-auto w-full bg-white min-h-screen sm:min-h-[calc(100vh-3rem)] overflow-hidden
                    sm:rounded-3xl sm:shadow-xl
                    sm:max-w-md md:max-w-2xl lg:max-w-4xl"
      >
        {renderScreen()}
      </div>
    </div>
  );
}

export default App;
