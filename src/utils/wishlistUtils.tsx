const WISHLIST_KEY = "wishlist_items";

export const getWishlistItems = () => {
  const items = localStorage.getItem(WISHLIST_KEY);
  return items ? JSON.parse(items) : [];
};

export const addToWishlist = (item: any) => {
  const wishlist = getWishlistItems();
  const exists = wishlist.find((i: any) => i.pName === item.pName);
  if (!exists) {
    wishlist.push(item);
    localStorage.setItem(WISHLIST_KEY, JSON.stringify(wishlist));
  }
};

export const removeFromWishlist = (index: number) => {
  const wishlist = getWishlistItems();
  wishlist.splice(index, 1);
  localStorage.setItem(WISHLIST_KEY, JSON.stringify(wishlist));
};

export const clearWishlist = () => {
  localStorage.removeItem(WISHLIST_KEY);
};
