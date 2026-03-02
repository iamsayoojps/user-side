import { useEffect, useState } from "react";
import {
  getCartItems,
  removeFromCart,
  getCartTotal,
  clearCart,
} from "../utils/cartUtils";
import ListDisplay from "../common/ListDisply";
import AlertMessage from "../common/AlertMessage";

const Cart = () => {
  const [cart, setCart] = useState<any[]>([]);
  const [alert, setAlert] = useState({ message: "", color: "" });

  useEffect(() => {
    setCart(getCartItems());
  }, []);

  const showAlert = (message: string, color: string) => {
    setAlert({ message, color });
    setTimeout(() => setAlert({ message: "", color: "" }), 3000);
  };

  const handleRemove = (index: number) => {
    removeFromCart(index);
    setCart(getCartItems());
    showAlert("Item removed from cart", "bg-red-500");
  };

  const handleBuyNow = () => {
    if (cart.length === 0) {
      showAlert("Your cart is empty!", "bg-red-500");
      return;
    }

    const existingOrders = JSON.parse(
      localStorage.getItem("orderHistory") || "[]"
    );
    const newOrder = {
      items: cart,
      total: getCartTotal(),
      date: new Date().toLocaleString(),
    };

    localStorage.setItem(
      "orderHistory",
      JSON.stringify([...existingOrders, newOrder])
    );

    showAlert("Purchase successful!", "bg-green-500");
    clearCart();
    setCart([]);
  };

  // Clear Cart
  const handleClear = () => {
    if (cart.length === 0) {
      showAlert("Cart is already empty!", "bg-red-500");
      return;
    }
    clearCart();
    setCart([]);
    showAlert("Cart cleared!", "bg-red-500");
  };

  return (
    <div className="relative">
      {alert.message && (
        <AlertMessage message={alert.message} color={alert.color} />
      )}

      <ListDisplay
        title="Your Cart"
        items={cart}
        showTotal
        totalAmount={getCartTotal()}
        onRemove={handleRemove}
        onBuyNow={handleBuyNow}
        // onClear={handleClear}
        showBuyNow
        showOrderHistory
      />
    </div>
  );
};

export default Cart;
