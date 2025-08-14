import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import BackButton from "../common/BackButton";

const OrderHistory = () => {
  const [orderHistory, setOrderHistory] = useState<any[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    const storedOrders = JSON.parse(
      localStorage.getItem("orderHistory") || "[]"
    );
    setOrderHistory(storedOrders);
  }, []);

  const handleClearHistory = () => {
    localStorage.removeItem("orderHistory");
    setOrderHistory([]);
  };

  return (
    <div className="p-6 max-w-3xl mx-auto bg-white rounded-xl shadow-md mt-6">
      <h1 className="text-3xl font-bold mb-6 text-center text-gray-800">
        Order History
      </h1>

      {orderHistory.length === 0 ? (
        <p className="text-center text-gray-500 text-lg">
          You have no previous orders.
        </p>
      ) : (
        <div className="space-y-6">
          {orderHistory.map((order, index) => (
            <div
              key={index}
              className="bg-gray-100 p-4 rounded-lg shadow-sm hover:shadow-md transition-shadow"
            >
              <p className="font-semibold text-gray-800">
                Order {index + 1} - {order.date}
              </p>
              <p className="text-sm text-gray-600 mt-1">
                Total: ₹{order.total}
              </p>
              <div className="mt-3">
                <h3 className="font-semibold text-gray-700">Items:</h3>
                <ul className="list-disc pl-6">
                  {order.items.map((item: any, i: number) => (
                    <li key={i} className="text-sm text-gray-600">
                      {item.pName} - ₹{item.price}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}

          {/* Clear History Button */}
          <div className="text-center mt-6">
            <button
              onClick={handleClearHistory}
              className="bg-red-500 hover:bg-red-600 text-white font-semibold px-6 py-2 rounded-lg transition-colors shadow-md"
            >
              Clear History
            </button>
          </div>
        </div>
      )}

      <div className="mt-6 text-center">
        <div className="mt-4 flex justify-center">
          <BackButton />
        </div>
      </div>
    </div>
  );
};

export default OrderHistory;
