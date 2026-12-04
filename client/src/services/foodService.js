const API_URL = `${import.meta.env.VITE_API_URL}/foods`;
export const getAllFoods = async () => {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error("Failed to fetch foods");
  }

  return await response.json();
};