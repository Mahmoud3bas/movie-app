import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import MovieCard from '../components/MovieCard';
import LoadingSpinner from '../components/LoadingSpinner';
import SearchBar from '../components/SearchBar';
import { getPopularMovies, getPopularTVShows, searchMoviesAndTV } from '../services/tmdbApi';
import './HomePage.css';

const HomePage = () => {
  const navigate = useNavigate();
  const [popularMovies, setPopularMovies] = useState([]);
  const [popularTVShows, setPopularTVShows] = useState([]);
  const [searchResults, setSearchResults] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSearching, setIsSearching] = useState(false);
  const [searchError, setSearchError] = useState(null);
  const [hasSearched, setHasSearched] = useState(false);

  useEffect(() => {
    const loadPopularContent = async () => {
      try {
        setIsLoading(true);
        const [movies, tvShows] = await Promise.all([
          getPopularMovies(),
          getPopularTVShows()
        ]);
        setPopularMovies(movies);
        setPopularTVShows(tvShows);
      } catch (error) {
        console.error('Error loading popular content:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadPopularContent();
  }, []);

  const handleSearch = useCallback(async (query) => {
    if (!query.trim()) {
      setSearchResults([]);
      setHasSearched(false);
      return;
    }

    setIsSearching(true);
    setSearchError(null);
    setHasSearched(true);

    try {
      const results = await searchMoviesAndTV(query);
      setSearchResults(results);
    } catch (error) {
      console.error('Search error:', error);
      setSearchError('Failed to search. Please check your API key and try again.');
      setSearchResults([]);
    } finally {
      setIsSearching(false);
    }
  }, []);

  const handleItemClick = useCallback((item) => {
    navigate(`/preview/${item.media_type}/${item.id}`);
  }, [navigate]);

  if (isLoading) {
    return (
      <div className="home-page">
        <header className="home-header">
          <h1>Movie & TV Series</h1>
          <p>Discover the latest popular movies and TV series</p>
        </header>
        <main className="home-main">
          <LoadingSpinner />
        </main>
      </div>
    );
  }

  return (
    <div className="home-page">
      <header className="home-header">
        <h1>Movie & TV Series</h1>
        <p>Discover the latest popular movies and TV series</p>
      </header>

      <main className="home-main">
        <SearchBar onSearch={handleSearch} isLoading={isSearching} />

        {searchError && (
          <div className="home-error">
            <p>{searchError}</p>
            <p className="home-error-hint">
              Make sure you have set VITE_TMDB_API_KEY in your .env file
            </p>
          </div>
        )}

        {isSearching && searchResults.length === 0 && <LoadingSpinner />}

        {hasSearched && !isSearching && searchResults.length > 0 && (
          <div className="home-section">
            <h2>Search Results ({searchResults.length})</h2>
            <div className="results-grid">
              {searchResults.map((item) => (
                <MovieCard
                  key={`${item.media_type}-${item.id}`}
                  item={item}
                  onClick={handleItemClick}
                />
              ))}
            </div>
          </div>
        )}

        {hasSearched && !isSearching && searchResults.length === 0 && !searchError && (
          <div className="home-empty">
            <p>No results found. Try a different search term.</p>
          </div>
        )}

        {!hasSearched && (
          <>
            <div className="home-section">
              <h2>Popular Movies</h2>
              <div className="results-grid">
                {popularMovies.map((item) => (
                  <MovieCard
                    key={`movie-${item.id}`}
                    item={item}
                    onClick={handleItemClick}
                  />
                ))}
              </div>
            </div>

            <div className="home-section">
              <h2>Popular TV Series</h2>
              <div className="results-grid">
                {popularTVShows.map((item) => (
                  <MovieCard
                    key={`tv-${item.id}`}
                    item={item}
                    onClick={handleItemClick}
                  />
                ))}
              </div>
            </div>
          </>
        )}
      </main>
    </div>
  );
};

export default HomePage;

