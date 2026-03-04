import { useParams } from "react-router-dom"
import { useState, useEffect } from 'react'
import { getMovieDetails } from '../services/tmdbApi'
import './MovieDetails.css'

function MovieDetails() {
    const { id } = useParams();
    const [movieDetails, setMovieDetails] = useState(null);
    const [error, setError] = useState(null);


    useEffect(() => {
        const loadMovieDetails = async () => {
            try {
                const movieDetailsGet = await getMovieDetails(id)
                setMovieDetails(movieDetailsGet)

            } catch (err) {
                setError("Failed to load movies");
                console.error(err);
            }

        }

        loadMovieDetails()
    }, [])



    if (movieDetails) {
        return (

            <div>
                <h1>{movieDetails.title}</h1>
                <h3>Released: {movieDetails.release_date}</h3>

                <img className="poster" src={`https://image.tmdb.org/t/p/w500${movieDetails.poster_path}`} title={movieDetails.title} alt={movieDetails.title} />

                <p>{movieDetails.overview}</p>
                <table>
                    <tbody>
                        <tr>
                            <th>Genres:</th>
                            <td>{movieDetails.genres.map(genre =>genre.name) + " "}</td>
                        </tr>
                        <tr>
                            <th>Rating:</th>
                            <td>{movieDetails.vote_average.toFixed(1)}</td>
                        </tr>
                        <tr>
                            <th>Runtime:</th>
                            <td>{Math.floor(movieDetails.runtime/60)}h {movieDetails.runtime%60}min </td>
                        </tr>
                    </tbody>
                </table>


            </div>
        )
    } else {
        return "Loading..."
    }
}

export default MovieDetails