import React from "react";

interface ButtonProps {
  onClick: () => void;
}

const baseButtonStyles =
  "flex items-center justify-center gap-2 font-semibold text-center whitespace-nowrap py-2 px-6 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 ease-in-out transform hover:-translate-y-0.5 w-44 h-12";

export const AddToCartButton: React.FC<ButtonProps> = ({ onClick }) => (
  <button
    onClick={onClick}
    className={`${baseButtonStyles} bg-gradient-to-r from-green-600 to-emerald-500 text-white hover:from-green-700 hover:to-emerald-600`}
  >
    <i className="fa fa-shopping-cart" />
    Add to Cart
  </button>
);

export const AddToWishlistButton: React.FC<ButtonProps> = ({ onClick }) => (
  <button
    onClick={onClick}
    className={`${baseButtonStyles} border-2 border-pink-500 text-pink-600 bg-white hover:bg-pink-50`}
  >
    <i className="fa fa-heart" />
    Add to Wishlist
  </button>
);
