import { Link } from 'react-router-dom'
import './MovieCard.css'

function MovieCard({ movie }) {
    return (<div className="card">
        <Link to={`/details/${movie.id}`} >
                <img src={`https://image.tmdb.org/t/p/w200${movie.poster_path}`} title={movie.title} alt={movie.title} />
                <div className="title">{movie.title}</div>
                <p>Released: {movie.release_date}<br />
                    Average rating: {movie.vote_average.toFixed(1)}</p>
        </Link></div>
    )
}

export default MovieCard