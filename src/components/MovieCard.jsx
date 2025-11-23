import { getPosterUrl } from '../services/tmdbApi';
import './MovieCard.css';

const MovieCard = ({ item, onClick }) => {
  const posterUrl = getPosterUrl(item.poster_path);
  const releaseDate = item.release_date || item.first_air_date;
  const year = releaseDate ? new Date(releaseDate).getFullYear() : 'N/A';
  const mediaType = item.media_type === 'movie' ? 'Movie' : 'TV Series';

  const handleClick = (e) => {
    e.preventDefault();
    onClick(item);
  };

  return (
    <div className="movie-card" onClick={handleClick}>
      <div className="movie-card-poster">
        {posterUrl ? (
          <img src={posterUrl} alt={item.title || item.name} />
        ) : (
          <div className="movie-card-placeholder">No Image</div>
        )}
        <div className="movie-card-type">{mediaType}</div>
      </div>
      <div className="movie-card-info">
        <h3 className="movie-card-title">{item.title || item.name}</h3>
        <p className="movie-card-year">{year}</p>
        {item.overview && (
          <p className="movie-card-overview">
            {item.overview.length > 150
              ? `${item.overview.substring(0, 150)}...`
              : item.overview}
          </p>
        )}
      </div>
    </div>
  );
};

export default MovieCard;

