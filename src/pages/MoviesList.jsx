import MovieCard from '../components/movieCard/MovieCard'
import { useState, useEffect } from 'react'
import { getMostPopularMovies } from '../services/tmdbApi'

function MoviesList() {

    const [movies, setMovies] = useState([]);
    const [error, setError] = useState(null);

    useEffect(() => {
        const loadMostPopularMovies = async () => {
            try {
                const mostPopularMovies = await getMostPopularMovies()
                setMovies(mostPopularMovies)
            } catch (err) {
                setError("Failed to load movies");
                console.error(err);
            }
        }
        loadMostPopularMovies()

    }, [])

    return (
        <div><h1>Most Popular Movies</h1>
            {movies.map(movie => <MovieCard key={movie.id} movie={movie}  />)}
        </div>
    )
}

export default MoviesList