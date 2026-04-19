const STORAGE_KEY = "favoriteMovies";

export const saveMovieId = (movieId) => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    const movieIds = stored ? JSON.parse(stored) : [];

    if (!movieIds.includes(movieId)) {
      movieIds.push(movieId);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(movieIds));
    }
  } catch (error) {
    console.error("Error al guardar el ID de la película:", error);
  }
};

export const getMovieIds = () => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error("Error al obtener los IDs de películas:", error);
    return [];
  }
};

export const removeMovieId = (movieId) => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    const movieIds = stored ? JSON.parse(stored) : [];

    const updated = movieIds.filter(id => id !== movieId);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch (error) {
    console.error("Error al eliminar el ID de la película:", error);
  }
};

export const clearMovieIds = () => {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error("Error al limpiar los IDs de películas:", error);
  }
};

// storage-handler.js
export const storage = {
    save(key, value) {
        // Al ser un objeto o string, lo ideal es stringificarlo por las dudas
        localStorage.setItem(key, JSON.stringify(value));
    },
    get(key) {
        const data = localStorage.getItem(key);
        try {
            return JSON.parse(data);
        } catch (e) {
            return data; // Si no es JSON, devuelve el string tal cual
        }
    },
    remove(key) {
        localStorage.removeItem(key);
    },
    clear() {
        localStorage.clear();
    }
};
