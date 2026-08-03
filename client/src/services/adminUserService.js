const API_URL = "http://localhost:5000/api/admin";

export const getUsers = async () => {
  const response = await fetch(`${API_URL}/users`);

  if (!response.ok) {
    throw new Error("Failed to fetch users");
  }

  return await response.json();
};