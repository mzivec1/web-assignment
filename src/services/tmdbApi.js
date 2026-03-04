const API_KEY = import.meta.env.VITE_TMDB_KEY;
const BASE_URL = "https://api.themoviedb.org/3"

export async function getMostPopularMovies() {
    const response = await fetch(`${BASE_URL}/movie/popular?api_key=${API_KEY}`);
    const data = await response.json();
    return data.results;
};

export async function getMovieDetails(id){
    const response = await fetch(`${BASE_URL}/movie/${id}?api_key=${API_KEY}`);
    const data = await response.json();
    
    return data;
}

export async function getKeyword(keyword) {
    const response = await fetch(`${BASE_URL}/search/keyword?query=${keyword}&api_key=${API_KEY}`);
    const data = await response.json();
    
    return data.results;
}

export async function findByKeyword(keywordId) {
    const response = await fetch(`${BASE_URL}/discover/movie?with_keywords=${keywordId}&api_key=${API_KEY}`);
    const data = await response.json();
    
    return data.results;

}
