import { useNavigate } from "react-router-dom";
import BackButton from "./BackButton";

interface ListDisplayProps {
  title: string;
  items: any[];
  showTotal?: boolean;
  totalAmount?: number;
  onRemove: (index: number) => void;
  onClear?: () => void;
  onBuyNow?: () => void;
  showBuyNow?: boolean;
  showOrderHistory?: boolean;
}

const ListDisplay = ({
  title,
  items,
  showTotal = false,
  totalAmount = 0,
  onRemove,
  onClear,
  onBuyNow,
  showBuyNow = false,
  showOrderHistory = false,
}: ListDisplayProps) => {
  const navigate = useNavigate();

  return (
    <div className="p-6 max-w-3xl mx-auto bg-white rounded-xl shadow-md mt-6">
      <h1 className="text-3xl font-bold mb-6 text-center text-gray-800">
        {title}
      </h1>

      {items.length === 0 ? (
        <p className="text-center text-gray-600 text-lg bg-gray-100 py-3 px-6 rounded-lg mt-6 shadow-sm">
          Your list is empty.
        </p>
      ) : (
        <>
          <div className="space-y-4">
            {items.map((item, i) => (
              <div
                key={i}
                className="flex justify-between items-center bg-gray-100 p-4 rounded-lg shadow-sm hover:shadow-md transition-shadow"
              >
                <div>
                  <p className="font-semibold text-gray-800">{item.pName}</p>
                  <p className="text-sm text-gray-600 mt-1">₹{item.price}</p>
                </div>
                <button
                  onClick={() => onRemove(i)}
                  className="text-red-600 hover:text-red-800 font-medium text-sm transition-colors"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>

          {/* Total and buy Now */}
          {showBuyNow && onBuyNow && (
            <div className="mt-6 flex justify-between items-center">
              <p className="text-xl font-bold text-gray-800">
                Total: ₹{totalAmount}
              </p>
              <button
                onClick={onBuyNow}
                className="bg-green-500 hover:bg-green-600 text-white font-semibold px-6 py-2 rounded-lg shadow-md transition-colors"
              >
                Buy Now
              </button>
            </div>
          )}

          {/* Clear button */}
          {onClear && (
            <div className="flex justify-center mt-6">
              <button
                onClick={onClear}
                className="bg-red-500 hover:bg-red-600 text-white font-semibold px-6 py-2 rounded-lg transition-colors shadow-md"
              >
                Clear {title}
              </button>
            </div>
          )}
        </>
      )}

      {/* Order history button */}
      {showOrderHistory && (
        <div className="mt-6 text-center">
          <button
            onClick={() => navigate("/order-history")}
            className="bg-blue-500 hover:bg-blue-600 text-white text-sm font-medium py-1.5 px-4 rounded-lg shadow-md transition duration-200"
          >
            View Order History
          </button>
        </div>
      )}

      <div className="mt-6 text-center">
        <BackButton />
      </div>
    </div>
  );
};

export default ListDisplay;
