import axios from 'axios';

const API_KEY = "237155b2646201a133c75b942554636b";
const BASE_URL = "https://api.themoviedb.org/3";

const tmdb = axios.create({
    baseURL: BASE_URL,
    params: {
        api_key: API_KEY,
    },
});

export const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500";
export const IMAGE_BASE_URL_ORIGINAL = "https://image.tmdb.org/t/p/original";

export const fetchTrending = async () => {
    const response = await tmdb.get('/trending/movie/week');
    return response.data.results;
};

export const fetchMovies = async (category) => {
    // category can be 'popular', 'top_rated', 'upcoming'
    const response = await tmdb.get(`/movie/${category}`);
    return response.data.results;
}

export const searchMovies = async (query) => {
    const response = await tmdb.get('/search/movie', {
        params: { query },
    });
    return response.data.results;
};

export const fetchMovieVideos = async (id) => {
    const response = await tmdb.get(`/movie/${id}/videos`);
    return response.data.results;
};

export const fetchGenres = async () => {
    const response = await tmdb.get('/genre/movie/list');
    return response.data.genres;
}

export const fetchUpcoming = async () => {
    const response = await tmdb.get('/movie/upcoming');
    return response.data.results;
}

export const fetchMovieDetails = async (id) => {
    const response = await tmdb.get(`/movie/${id}`);
    return response.data;
};

export const fetchMovieCredits = async (id) => {
    const response = await tmdb.get(`/movie/${id}/credits`);
    return response.data;
};

export const fetchSimilarMovies = async (id) => {
    const response = await tmdb.get(`/movie/${id}/similar`);
    return response.data.results;
};

export default tmdb;
