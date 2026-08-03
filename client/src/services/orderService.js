const API_URL = "http://localhost:5000/api/orders";

export const getOrders = async (userId) => {
  const response = await fetch(`${API_URL}/${userId}`);

  if (!response.ok) {
    throw new Error("Failed to fetch orders");
  }

  return await response.json();
};

export const placeOrder = async (userId) => {
  const response = await fetch(`${API_URL}/place`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      user_id: userId,
    }),
  });

  return await response.json();
};