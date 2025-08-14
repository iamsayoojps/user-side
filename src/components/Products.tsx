import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { useState } from "react";
import { addToCart } from "../utils/cartUtils";
import { addToWishlist } from "../utils/wishlistUtils";
import { AddToCartButton, AddToWishlistButton } from "../common/ActionButtons";
import AlertMessage from "../common/AlertMessage";

const Products = () => {
  const productData = useSelector((state: any) => state.products);
  const { searchTerm, selectedCategory } = useSelector(
    (state: any) => state.searchFilter
  );

  const [showAlert, setShowAlert] = useState(false);
  const [alertMessage, setAlertMessage] = useState("");
  const [alertColor, setAlertColor] = useState("bg-green-500");

  const triggerAlert = (message: string, color = "bg-green-500") => {
    setAlertMessage(message);
    setAlertColor(color);
    setShowAlert(true);
    setTimeout(() => setShowAlert(false), 2000);
  };

  const handleAddToCart = (product: any) => {
    addToCart(product);
    triggerAlert(`${product.pName} added to cart!`);
  };

  const handleAddToWishlist = (product: any) => {
    addToWishlist(product);
    triggerAlert(`${product.pName} added to wishlist!`, "bg-yellow-400");
  };

  const filteredProducts = productData.filter((product: any) => {
    const matchesCategory =
      selectedCategory === "All" || product.category === selectedCategory;
    const matchesSearch = product.pName
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <>
      {showAlert && <AlertMessage message={alertMessage} color={alertColor} />}

      {/* Products Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 px-4 pt-6 pb-10">
        {filteredProducts.map((product: any) => (
          <div
            key={product.pName}
            className="flex flex-col justify-between bg-white p-4 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
          >
            {/* Image */}
            <div className="overflow-hidden rounded-lg mb-4 group">
              <Link to={`/product/${product.id}`}>
                <img
                  src={product.img}
                  alt={product.pName}
                  className="w-full h-[250px] object-contain mx-auto transition-transform duration-300 group-hover:scale-105 cursor-pointer"
                />
              </Link>
            </div>

            {/* Product Details */}
            <div className="text-center flex-1 flex flex-col justify-between">
              <h5 className="font-bold text-lg text-gray-900">
                {product.pName}
              </h5>
              <p className="font-semibold text-xl text-green-600 mt-1">
                ${product.price}
              </p>
              <div className="flex justify-center space-x-1 text-yellow-400 mt-2">
                {[...Array(5)].map((_, i) => (
                  <i key={i} className="fa fa-star" />
                ))}
              </div>
            </div>

            {/* Buttons */}
            <div className="mt-4 flex flex-col items-center gap-2">
              <AddToCartButton
                onClick={() => handleAddToCart(product)}
                className="w-full"
              />
              <AddToWishlistButton
                onClick={() => handleAddToWishlist(product)}
                className="w-full"
              />
            </div>
          </div>
        ))}

        {filteredProducts.length === 0 && (
          <p className="text-center text-lg mt-10 text-gray-600 w-full col-span-full">
            No products found.
          </p>
        )}
      </div>
    </>
  );
};

export default Products;
