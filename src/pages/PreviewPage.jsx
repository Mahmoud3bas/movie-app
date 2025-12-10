import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getItemDetails, getTVSeasonDetails, getPosterUrl, getBackdropUrl } from '../services/tmdbApi';
import LoadingSpinner from '../components/LoadingSpinner';
import VideoPlayer from '../components/VideoPlayer';
import '../components/PreviewPage.css';
import './PreviewPage.css';

const PreviewPage = () => {
  const { mediaType, id } = useParams();
  const navigate = useNavigate();
  const [details, setDetails] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedSeason, setSelectedSeason] = useState(1);
  const [selectedEpisode, setSelectedEpisode] = useState(1);
  const [seasonDetails, setSeasonDetails] = useState(null);
  const [loadingSeason, setLoadingSeason] = useState(false);
  const [videoItem, setVideoItem] = useState(null);
  const [videoSeason, setVideoSeason] = useState(null);
  const [videoEpisode, setVideoEpisode] = useState(null);

  useEffect(() => {
    const loadDetails = async () => {
      if (!mediaType || !id) return;

      try {
        // Reset state when route changes
        setLoading(true);
        setError(null);
        setDetails(null);
        setSelectedSeason(1);
        setSelectedEpisode(1);
        setSeasonDetails(null);
        setVideoItem(null);
        setVideoSeason(null);
        setVideoEpisode(null);

        const itemDetails = await getItemDetails(mediaType, id);
        setDetails(itemDetails);

        // For TV series, load first season details
        if (mediaType === 'tv' && itemDetails.seasons && itemDetails.seasons.length > 0) {
          setSelectedSeason(1);
          setSelectedEpisode(1);
          await loadSeasonDetails(id, 1);
        }
      } catch (err) {
        console.error('Error loading details:', err);
        setError(err.message || 'Failed to load details');
      } finally {
        setLoading(false);
      }
    };

    loadDetails();
  }, [mediaType, id]);

  const loadSeasonDetails = async (tvId, seasonNumber) => {
    try {
      setLoadingSeason(true);
      const seasonData = await getTVSeasonDetails(tvId, seasonNumber);
      setSeasonDetails(seasonData);
      // Reset to first episode when season changes, or 1 if no episodes
      if (seasonData.episodes && seasonData.episodes.length > 0) {
        setSelectedEpisode(seasonData.episodes[0].episode_number);
      } else {
        setSelectedEpisode(1);
      }
    } catch (err) {
      console.error('Error loading season details:', err);
      setSeasonDetails(null);
      setSelectedEpisode(1);
    } finally {
      setLoadingSeason(false);
    }
  };

  const handleSeasonChange = async (seasonNumber) => {
    setSelectedSeason(seasonNumber);
    if (mediaType === 'tv') {
      await loadSeasonDetails(id, seasonNumber);
    }
  };

  const handleWatch = () => {
    const item = {
      id: parseInt(id),
      media_type: mediaType,
      title: details?.title,
      name: details?.name
    };
    
    if (mediaType === 'tv') {
      setVideoItem(item);
      setVideoSeason(selectedSeason);
      setVideoEpisode(selectedEpisode);
    } else {
      setVideoItem(item);
      setVideoSeason(null);
      setVideoEpisode(null);
    }
  };

  const handleCloseVideo = () => {
    setVideoItem(null);
    setVideoSeason(null);
    setVideoEpisode(null);
  };

  const handleNextEpisode = async () => {
    if (mediaType !== 'tv' || !seasonDetails || !details) return;

    const currentEpisodes = seasonDetails.episodes || [];
    const currentSeasons = details.seasons || [];

    const currentEpisodeIndex = currentEpisodes.findIndex(ep => ep.episode_number === videoEpisode);
    const nextEpisodeIndex = currentEpisodeIndex + 1;

    // Check if there's a next episode in the current season
    if (nextEpisodeIndex < currentEpisodes.length) {
      const nextEpisode = currentEpisodes[nextEpisodeIndex];
      setVideoEpisode(nextEpisode.episode_number);
      setSelectedEpisode(nextEpisode.episode_number);
    } else {
      // Move to next season, first episode
      const currentSeasonIndex = currentSeasons.findIndex(s => s.season_number === videoSeason);
      const nextSeasonIndex = currentSeasonIndex + 1;
      
      if (nextSeasonIndex < currentSeasons.length) {
        const nextSeason = currentSeasons[nextSeasonIndex];
        setSelectedSeason(nextSeason.season_number);
        setVideoSeason(nextSeason.season_number);
        await loadSeasonDetails(id, nextSeason.season_number);
        // After loading season details, set videoEpisode to the first episode
        const newSeasonData = await getTVSeasonDetails(id, nextSeason.season_number);
        if (newSeasonData.episodes && newSeasonData.episodes.length > 0) {
          const firstEpisode = newSeasonData.episodes[0];
          setVideoEpisode(firstEpisode.episode_number);
          setSelectedEpisode(firstEpisode.episode_number);
        }
      }
    }
  };

  const handleBack = () => {
    navigate('/');
  };

  if (loading) {
    return (
      <div className="preview-page">
        <div className="preview-container">
          <button className="preview-back" onClick={handleBack}>← Back</button>
          <LoadingSpinner />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="preview-page">
        <div className="preview-container">
          <button className="preview-back" onClick={handleBack}>← Back</button>
          <div className="preview-error">
            <p>{error}</p>
          </div>
        </div>
      </div>
    );
  }

  if (!details) return null;

  const posterUrl = getPosterUrl(details.poster_path);
  const backdropUrl = getBackdropUrl(details.backdrop_path);
  const releaseDate = details.release_date || details.first_air_date;
  const year = releaseDate ? new Date(releaseDate).getFullYear() : 'N/A';
  const isTV = mediaType === 'tv';
  const seasons = details.seasons || [];
  const episodes = seasonDetails?.episodes || [];

  const hasNextEpisode = () => {
    if (mediaType !== 'tv' || !seasonDetails || !episodes.length || !videoEpisode) return false;
    
    const currentEpisodeIndex = episodes.findIndex(ep => ep.episode_number === videoEpisode);
    const nextEpisodeIndex = currentEpisodeIndex + 1;
    
    // Check if there's a next episode in current season
    if (nextEpisodeIndex < episodes.length) {
      return true;
    }
    
    // Check if there's a next season
    const currentSeasonIndex = seasons.findIndex(s => s.season_number === videoSeason);
    return currentSeasonIndex + 1 < seasons.length;
  };

  return (
    <div className="preview-page">
      <div className="preview-container">
        <button className="preview-back" onClick={handleBack}>← Back</button>
        
        {backdropUrl && (
          <div className="preview-backdrop">
            <img src={backdropUrl} alt={details.title || details.name} />
            <div className="preview-backdrop-overlay"></div>
          </div>
        )}

        <div className="preview-content">
          <div className="preview-main">
            {posterUrl && (
              <div className="preview-poster">
                <img src={posterUrl} alt={details.title || details.name} />
              </div>
            )}

            <div className="preview-info">
              <h1 className="preview-title">{details.title || details.name}</h1>
              
              <div className="preview-meta">
                <span className="preview-year">{year}</span>
                {details.runtime && (
                  <span className="preview-runtime">{details.runtime} min</span>
                )}
                {details.episode_run_time && details.episode_run_time.length > 0 && (
                  <span className="preview-runtime">{details.episode_run_time[0]} min/ep</span>
                )}
                {details.vote_average && (
                  <span className="preview-rating">⭐ {details.vote_average.toFixed(1)}</span>
                )}
              </div>

              {details.genres && details.genres.length > 0 && (
                <div className="preview-genres">
                  {details.genres.map((genre) => (
                    <span key={genre.id} className="preview-genre">{genre.name}</span>
                  ))}
                </div>
              )}

              {details.overview && (
                <p className="preview-overview">{details.overview}</p>
              )}

              {isTV && (
                <div className="preview-episode-selector">
                  <div className="preview-selector-group">
                    <label htmlFor="season-select">Season:</label>
                    <select
                      id="season-select"
                      value={selectedSeason}
                      onChange={(e) => handleSeasonChange(Number(e.target.value))}
                      disabled={loadingSeason}
                    >
                      {seasons
                        .filter((season) => season.season_number >= 0)
                        .map((season) => (
                          <option key={season.id} value={season.season_number}>
                            Season {season.season_number}
                            {season.name && ` - ${season.name}`}
                            {season.episode_count && ` (${season.episode_count} episodes)`}
                          </option>
                        ))}
                    </select>
                  </div>

                  {loadingSeason ? (
                    <div className="preview-loading-episodes">Loading episodes...</div>
                  ) : episodes.length > 0 ? (
                    <div className="preview-selector-group">
                      <label htmlFor="episode-select">Episode:</label>
                      <select
                        id="episode-select"
                        value={selectedEpisode}
                        onChange={(e) => setSelectedEpisode(Number(e.target.value))}
                      >
                        {episodes.map((episode) => (
                          <option key={episode.id} value={episode.episode_number}>
                            Episode {episode.episode_number}
                            {episode.name && ` - ${episode.name}`}
                          </option>
                        ))}
                      </select>
                    </div>
                  ) : (
                    <div className="preview-loading-episodes">No episodes available for this season</div>
                  )}

                  {seasonDetails && episodes.length > 0 && (
                    <div className="preview-episode-info">
                      {episodes[selectedEpisode - 1]?.overview && (
                        <p className="preview-episode-overview">
                          {episodes[selectedEpisode - 1].overview}
                        </p>
                      )}
                      {episodes[selectedEpisode - 1]?.air_date && (
                        <p className="preview-episode-date">
                          Air date: {new Date(episodes[selectedEpisode - 1].air_date).toLocaleDateString()}
                        </p>
                      )}
                    </div>
                  )}
                </div>
              )}

              <button 
                className="preview-watch-button" 
                onClick={handleWatch}
                disabled={isTV && (!episodes || episodes.length === 0)}
              >
                {isTV ? `Watch S${selectedSeason}E${selectedEpisode}` : 'Watch Now'}
              </button>
            </div>
          </div>
        </div>
      </div>

      {videoItem && (
        <VideoPlayer
          item={videoItem}
          season={videoSeason}
          episode={videoEpisode}
          onClose={handleCloseVideo}
          onNextEpisode={handleNextEpisode}
          hasNextEpisode={hasNextEpisode()}
        />
      )}
    </div>
  );
};

export default PreviewPage;

