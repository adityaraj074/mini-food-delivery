import axios from "axios";

const API_URL = "http://10.0.2.2:3000";

export const fetchRestaurants = async () => {
  const res = await axios.get(`${API_URL}/restaurants`);
  return res.data;
};

export const fetchRestaurantById = async (id: number) => {
  const res = await axios.get(`${API_URL}/restaurants/${id}`);
  return res.data;
};
