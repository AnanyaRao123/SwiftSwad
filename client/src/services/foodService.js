const API_URL = "http://localhost:5000/api/foods";

export const getAllFoods = async () => {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error("Failed to fetch foods");
  }

  return await response.json();
};