
import MovieCard from '../components/movieCard/MovieCard'
import { useState } from 'react'
import { getKeyword, findByKeyword } from '../services/tmdbApi';

function Search() {

    const [query, setQuery] = useState("");
    const [movies, setMovies] = useState([]);
    const [error, setError] = useState(null);

    const searchByKeyword = async (keyword) => {
        try {
            const getKeywords = await getKeyword(keyword);
            if (!getKeywords.length) {
                setMovies([]);
                return;
            }

            const byKeyword = await findByKeyword(getKeywords[0].id)
            setMovies(byKeyword)

        } catch (err) {
            setError("Failed to load movies");
            console.error(err);
        }

    }

    const handleSubmit = (e) => {
        e.preventDefault();
        searchByKeyword(query)

    }
    return (
        <div>
            {/* 🔎 SEARCH BAR */}
            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    placeholder="Search by keyword..."
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                />
                <button type="submit">Search</button>
            </form>

            <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem" }}>
            {movies.map(movie => <MovieCard key={movie.id} movie={movie}  />)}
            </div>

        </div>
    );


}

export default Search