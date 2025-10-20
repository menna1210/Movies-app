export const BASE_URL = "https://api.themoviedb.org/3";
export const API_KEY = "9813ce01a72ca1bd2ae25f091898b1c7";
export const IMG_PATH = "https://image.tmdb.org/t/p/w500";


export const getPopularMovies = async () => {
  try {
    const response = await fetch(
      `${BASE_URL}/discover/movie?sort_by=popularity.desc&api_key=${API_KEY}`
    );
    const data = await response.json();
    return data.results;
  } catch (error) {
    console.error("Error fetching popular movies:", error);
    return [];
  }
};


export const getLatestMovies = async () => {
  try {
    const response = await fetch(
      `${BASE_URL}/discover/movie?sort_by=release_date.desc&api_key=${API_KEY}`
    );
    const data = await response.json();
    return data.results;
  } catch (error) {
    console.error("Error fetching latest movies:", error);
    return [];
  }
};


export const getMovieById = async (movieId) => {
  try {
    const response = await fetch(`${BASE_URL}/movie/${movieId}?api_key=${API_KEY}`);
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching movie by ID:", error);
    return null;
  }
};
