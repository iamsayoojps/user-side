import { useEffect, useState } from "react";
import {
  getWishlistItems,
  removeFromWishlist,
  clearWishlist,
} from "../utils/wishlistUtils";
import ListDisplay from "../common/ListDisply";
import AlertMessage from "../common/AlertMessage";

const Wishlist = () => {
  const [wishlist, setWishlist] = useState<any[]>([]);
  const [alert, setAlert] = useState<{ message: string; color: string } | null>(
    null
  );

  useEffect(() => {
    setWishlist(getWishlistItems());
  }, []);

  const showAlert = (message: string, color = "bg-green-500") => {
    setAlert({ message, color });
    setTimeout(() => setAlert(null), 3000);
  };

  const handleRemove = (index: number) => {
    removeFromWishlist(index);
    setWishlist(getWishlistItems());
  };

  const handleClear = () => {
    clearWishlist();
    setWishlist([]);
    showAlert("Wishlist cleared successfully!", "bg-green-500");
  };

  return (
    <>
      {alert && <AlertMessage message={alert.message} color={alert.color} />}
      <ListDisplay
        title="Your Wishlist"
        items={wishlist}
        onRemove={handleRemove}
        onClear={handleClear}
      />
    </>
  );
};

export default Wishlist;
