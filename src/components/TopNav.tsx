import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../store"; // ✅ import RootState
import {
  setSearchTerm,
  setSelectedCategory,
} from "../store/slices/searchFilterSlice";
import { getCartItems } from "../utils/cartUtils";
import { getWishlistItems } from "../utils/wishlistUtils";
import { logoutUser } from "../store/slices/userSlice"; // ✅ add logout

const TopNav: React.FC = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { searchTerm, selectedCategory } = useSelector(
    (state: RootState) => state.searchFilter
  );

  // ✅ get user from Redux Persist instead of localStorage
  const user = useSelector((state: RootState) => state.user);

  // cart & wishlist counts
  const [cartCount, setCartCount] = useState(0);
  const [wishlistCount, setWishlistCount] = useState(0);

  useEffect(() => {
    setCartCount(getCartItems().length);
    setWishlistCount(getWishlistItems().length);

    const handleCartUpdate = () => setCartCount(getCartItems().length);
    const handleWishlistUpdate = () =>
      setWishlistCount(getWishlistItems().length);

    window.addEventListener("cartUpdated", handleCartUpdate);
    window.addEventListener("wishlistUpdated", handleWishlistUpdate);

    return () => {
      window.removeEventListener("cartUpdated", handleCartUpdate);
      window.removeEventListener("wishlistUpdated", handleWishlistUpdate);
    };
  }, []);

  const handleLogout = () => {
    dispatch(logoutUser()); // ✅ clears Redux Persist
    navigate("/login");
  };

  return (
    <div className="bg-gray-900 text-white shadow-md w-full overflow-x-auto fixed top-0 left-0 z-50">
      <div className="flex flex-wrap sm:flex-nowrap items-center gap-4 px-4 py-3 min-w-full">
        {/* Brand */}
        <div className="text-2xl font-bold w-full sm:w-1/4 min-w-[150px]">
          eStore
        </div>

        {/* Search Section */}
        <div className="flex items-center bg-white rounded w-full sm:w-1/2 px-2 py-1 min-w-0 gap-2">
          <select
            value={selectedCategory}
            onChange={(e) => dispatch(setSelectedCategory(e.target.value))}
            className="w-[20%] min-w-[70px] h-10 bg-gray-400 text-sm font-semibold border-none px-2"
          >
            <option>All</option>
            <option>Men</option>
            <option>Women</option>
            <option>Kids</option>
          </select>

          <input
            type="text"
            value={searchTerm}
            onChange={(e) => dispatch(setSearchTerm(e.target.value))}
            className="w-full min-w-0 h-10 px-4 text-sm text-gray-800 placeholder:text-gray-400 bg-transparent focus:outline-none"
            placeholder="Search..."
          />

          <button className="w-10 h-10 bg-gray-400 flex items-center justify-center">
            <i className="fa fa-search" />
          </button>
        </div>

        {/* User/Login/Register Section */}
        <div className="flex items-center justify-end w-full sm:w-auto gap-2 text-sm">
          <i className="fa fa-user-circle text-xl" />
          {user && user.username ? (
            <>
              <Link to="/profile" className="hover:underline">
                {user.username}
              </Link>
              {/* <button
                onClick={handleLogout}
                className="text-red-400 hover:underline"
              >
                Logout
              </button> */}
            </>
          ) : (
            <>
              <Link to="/login" className="hover:underline">
                Login
              </Link>
              <span>/</span>
              <Link to="/register" className="hover:underline">
                Register
              </Link>
            </>
          )}
        </div>

        {/* Cart/Wishlist */}
        <div className="flex items-center justify-end w-full sm:w-auto gap-4 text-lg">
          {/* Wishlist */}
          <Link
            to="/wishlist"
            title="Wishlist"
            className="relative text-red-500 hover:text-red-600"
          >
            <i className="fa fa-heart" />
            {wishlistCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full">
                {wishlistCount}
              </span>
            )}
          </Link>

          {/* Cart */}
          <Link to="/cart" title="Cart" className="relative">
            <i className="fa fa-shopping-cart" />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-green-500 text-white text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full">
                {cartCount}
              </span>
            )}
          </Link>
        </div>
      </div>
    </div>
  );
};

export default TopNav;
