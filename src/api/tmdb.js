import axios from 'axios'

const tmdbApi = axios.create({
    baseURL: 'https://api.themoviedb.org/3',
    params: {
        api_key: import.meta.env.VITE_TMDB_API_KEY,
        language: 'en-US',
    },
})

export function getTrendingMovies(page = 1) {
    return tmdbApi.get('/trending/movie/day', { params: { page } })
}

export function discoverMoviesByGenre(genreId, page = 1) {
    return tmdbApi.get('/discover/movie', { params: { page, with_genres: genreId, sort_by: 'popularity.desc' } })
}

export function searchMovies(query, page = 1) {
    return tmdbApi.get('/search/movie', { params: { query, page } })
}

export function getMovieDetails(movieId) {
    return tmdbApi.get(`/movie/${movieId}`)
}

export default tmdbApi
