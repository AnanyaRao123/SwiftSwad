const API_URL = `${import.meta.env.VITE_API_URL}/admin/users`;
const getToken = () => {
  return localStorage.getItem("adminToken");
};

export const getUsers = async () => {
  const response = await fetch(API_URL, {
    headers: {
      Authorization: `Bearer ${getToken()}`,
    },
  });

  if (!response.ok) {
    throw new Error("Failed to fetch users");
  }

  return await response.json();
};