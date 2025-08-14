export const getCartItems = () => {
  return JSON.parse(localStorage.getItem("cart") || "[]");
};

export const saveCartItems = (items: any[]) => {
  localStorage.setItem("cart", JSON.stringify(items));
};

export const addToCart = (product: any) => {
  const cart = getCartItems();
  cart.push(product);
  saveCartItems(cart);
};

export const removeFromCart = (index: number) => {
  const cart = getCartItems();
  cart.splice(index, 1);
  saveCartItems(cart);
};

export const getCartTotal = () => {
  const cart = getCartItems();
  return cart.reduce((total: number, item: any) => total + item.price, 0);
};

export const clearCart = () => {
  localStorage.removeItem("cart");
};
