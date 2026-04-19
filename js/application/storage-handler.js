const STORAGE_KEY_FAV = "CFMovieQuest_favoritesMovies";
const STORAGE_KEY_HIST = "CFMovieQuest_historicMovies";

const readStorage = () => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY_FAV);
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error("Error al leer localStorage:", error);
    return [];
  }
};

export const movieExists = (movieId) => {
  const movies = readStorage();
  return movies.some(m => m.id === movieId);
};

const writeStorage = (data) => {
  try {
    localStorage.setItem(STORAGE_KEY_FAV, JSON.stringify(data));
  } catch (error) {
    console.error("Error al escribir en localStorage:", error);
  }
};

export const saveMovie = (movieId, userData) => {
  const movies = readStorage();

  const exists = movies.find(m => m.id === movieId);
  if (!exists) {
    movies.push({ id: movieId, ...userData });
    writeStorage(movies);
  } else {
    console.warn(`La película con ID ${movieId} ya está guardada.`);
  }
};

export const getMovies = () => readStorage();

export const removeMovie = (movieId) => {
  const movies = readStorage();
  const updated = movies.filter(m => m.id !== movieId);
  writeStorage(updated);
};

export const clearMovies = () => {
  try {
    localStorage.removeItem(STORAGE_KEY_FAV);
  } catch (error) {
    console.error("Error al limpiar localStorage:", error);
  }
};

const readHistory = () => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY_HIST);
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error("Error al leer historial:", error);
    return [];
  }
};

const writeHistory = (data) => {
  try {
    localStorage.setItem(STORAGE_KEY_HIST, JSON.stringify(data));
  } catch (error) {
    console.error("Error al escribir historial:", error);
  }
};

export const saveVisit = (movieId) => {
  const history = readHistory();

  const updatedHistory = history.filter(entry => entry.id !== movieId);

  updatedHistory.unshift({
    id: movieId,
    visitedAt: new Date().toISOString()
  });

  writeHistory(updatedHistory);
};

export const getVisitHistory = () => readHistory();

export const clearVisitHistory = () => {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error("Error al limpiar historial:", error);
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
