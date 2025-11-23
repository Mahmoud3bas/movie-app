import axios from 'axios';

const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const BASE_URL = 'https://api.themoviedb.org/3';

const tmdbApi = axios.create({
  baseURL: BASE_URL,
  params: {
    api_key: API_KEY,
  },
});

export const searchMoviesAndTV = async (query) => {
  try {
    const response = await tmdbApi.get('/search/multi', {
      params: {
        query: query,
      },
    });
    return response.data.results.filter(
      (item) => item.media_type === 'movie' || item.media_type === 'tv'
    );
  } catch (error) {
    console.error('Error searching movies and TV:', error);
    throw error;
  }
};

export const getMovieDetails = async (id) => {
  try {
    const response = await tmdbApi.get(`/movie/${id}`, {
      params: {
        append_to_response: 'external_ids',
      },
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching movie details:', error);
    throw error;
  }
};

export const getTVDetails = async (id) => {
  try {
    const response = await tmdbApi.get(`/tv/${id}`, {
      params: {
        append_to_response: 'external_ids',
      },
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching TV details:', error);
    throw error;
  }
};

export const getItemDetails = async (type, id) => {
  if (type === 'movie') {
    return await getMovieDetails(id);
  } else {
    return await getTVDetails(id);
  }
};

export const getTVSeasonDetails = async (id, seasonNumber) => {
  try {
    const response = await tmdbApi.get(`/tv/${id}/season/${seasonNumber}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching TV season details:', error);
    throw error;
  }
};

export const getPosterUrl = (posterPath) => {
  if (!posterPath) return null;
  return `https://image.tmdb.org/t/p/w500${posterPath}`;
};

export const getBackdropUrl = (backdropPath) => {
  if (!backdropPath) return null;
  return `https://image.tmdb.org/t/p/w1280${backdropPath}`;
};

export const getPopularMovies = async () => {
  try {
    const response = await tmdbApi.get('/movie/popular');
    return response.data.results.map(item => ({
      ...item,
      media_type: 'movie'
    }));
  } catch (error) {
    console.error('Error fetching popular movies:', error);
    throw error;
  }
};

export const getPopularTVShows = async () => {
  try {
    const response = await tmdbApi.get('/tv/popular');
    return response.data.results.map(item => ({
      ...item,
      media_type: 'tv'
    }));
  } catch (error) {
    console.error('Error fetching popular TV shows:', error);
    throw error;
  }
};

