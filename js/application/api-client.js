import { API_KEY, BASE_URL } from "./config.example.js";

export const fetchFromTMDB = async (endpoint, params = "") => {
  try {
    const response = await fetch(`${BASE_URL}${endpoint}${params}`, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${API_KEY}`,
        accept: "application/json"
      }
    });

    if (!response.ok) {
      throw new Error(`Error en la petición: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error(`Hubo un problema al obtener datos de TMDB (${endpoint}):`, error);
    return null;
  }
};

