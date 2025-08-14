import { useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import { addToCart } from "../utils/cartUtils";
import { addToWishlist } from "../utils/wishlistUtils";
import { useState } from "react";
import { AddToCartButton, AddToWishlistButton } from "../common/ActionButtons";
import BackButton from "../common/BackButton";
import AlertMessage from "../common/AlertMessage";

type Product = {
  id: number;
  pName: string;
  price: number;
  img: string;
  category: string;
  description?: string;
};

const ProductDetail = () => {
  const { id } = useParams<{ id: string }>();
  const product = useSelector((state: any) =>
    state.products.find((item: Product) => item.id === Number(id))
  );

  const [alert, setAlert] = useState<{
    message: string;
    color?: string;
  } | null>(null);

  const triggerAlert = (message: string, color?: string) => {
    setAlert({ message, color });
    setTimeout(() => setAlert(null), 2000);
  };

  const handleAddToCart = () => {
    if (product) {
      addToCart(product);
      triggerAlert(`${product.pName} added to cart!`, "bg-green-500");
    }
  };

  const handleAddToWishlist = () => {
    if (product) {
      addToWishlist(product);
      triggerAlert(`${product.pName} added to wishlist!`, "bg-yellow-400");
    }
  };

  if (!product)
    return <p className="text-center mt-20 text-xl">Product not found.</p>;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-28">
      {alert && <AlertMessage message={alert.message} color={alert.color} />}

      <h1 className="text-3xl font-bold mb-10 text-center text-gray-800">
        Product Details
      </h1>

      <div className="flex flex-col lg:flex-row items-center bg-gray-100 p-6 rounded-lg shadow-md gap-10">
        <div className="w-full lg:w-1/2">
          <img
            src={product.img}
            alt={product.pName}
            className="w-full max-h-[400px] object-contain rounded"
          />
        </div>

        <div className="w-full lg:w-1/2 space-y-4 text-center lg:text-left">
          <h2 className="text-2xl font-semibold">{product.pName}</h2>
          <p className="text-xl text-gray-700">Price : ${product.price}</p>
          <p className="text-gray-600">
            {product.description ?? "No Description Available."}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4">
            <AddToCartButton onClick={handleAddToCart} />
            <AddToWishlistButton onClick={handleAddToWishlist} />
          </div>
          <div className="mt-4 flex justify-center lg:justify-center">
            <BackButton />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
