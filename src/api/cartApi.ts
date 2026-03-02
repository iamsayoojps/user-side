import API from "./axios";

export const addToCartAPI = async (productId: string, quantity: number = 1) => {
  const res = await API.post("/cart/add", { productId, quantity });
  return res.data;
};

export const getCartAPI = async () => {
  const res = await API.get("/cart");
  return res.data;
};

export const removeFromCartAPI = async (productId: string) => {
  const res = await API.post("/cart/remove", { productId });
  return res.data;
};
