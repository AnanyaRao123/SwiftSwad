const API_URL = `${import.meta.env.VITE_API_URL}/cart`;
export const getCart = async (userId) => {
  const response = await fetch(`${API_URL}/${userId}`);

  if (!response.ok) {
    throw new Error("Failed to fetch cart");
  }

  return await response.json();
};

export const addToCart = async (userId, foodId) => {
  const response = await fetch(`${API_URL}/add`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      user_id: userId,
      food_id: foodId,
    }),
  });

  return await response.json();
};

export const removeFromCart = async (cartId) => {
  const response = await fetch(`${API_URL}/${cartId}`, {
    method: "DELETE",
  });

  return await response.json();
};

export const increaseQuantity = async (cartId) => {
  const response = await fetch(`${API_URL}/increase/${cartId}`, {
    method: "PUT",
  });

  return await response.json();
};

export const decreaseQuantity = async (cartId) => {
  const response = await fetch(`${API_URL}/decrease/${cartId}`, {
    method: "PUT",
  });

  return await response.json();
};