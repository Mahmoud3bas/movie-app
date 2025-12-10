import { useState, useEffect } from 'react';
import { getVidSrcUrl } from '../services/vidsrcApi';
import { getItemDetails } from '../services/tmdbApi';
import LoadingSpinner from './LoadingSpinner';
import './VideoPlayer.css';

const VideoPlayer = ({ item, onClose, season, episode, onNextEpisode, hasNextEpisode }) => {
  const [embedUrl, setEmbedUrl] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [details, setDetails] = useState(null);

  useEffect(() => {
    const loadVideo = async () => {
      if (!item) return;

      try {
        setLoading(true);
        setError(null);

        const itemDetails = await getItemDetails(item.media_type, item.id);
        setDetails(itemDetails);

        const imdbId = itemDetails.imdb_id || itemDetails.external_ids?.imdb_id;
        
        if (!imdbId) {
          throw new Error('IMDb ID not found for this title');
        }

        // Use provided season/episode or default to 1
        const seasonNumber = season || 1;
        const episodeNumber = episode || 1;

        const url = getVidSrcUrl(
          item.media_type,
          imdbId,
          seasonNumber,
          episodeNumber
        );
        setEmbedUrl(url);
      } catch (err) {
        console.error('Error loading video:', err);
        setError(err.message || 'Failed to load video');
      } finally {
        setLoading(false);
      }
    };

    loadVideo();
  }, [item, season, episode]);

  if (!item) return null;

  return (
    <div className="video-player-overlay" onClick={onClose}>
      <div className="video-player-container" onClick={(e) => e.stopPropagation()}>
        <button className="video-player-close" onClick={onClose}>
          ×
        </button>
        {loading && <LoadingSpinner />}
        {error && (
          <div className="video-player-error">
            <p>{error}</p>
            <p className="video-player-error-hint">
              Please make sure the title has an IMDb ID available.
            </p>
          </div>
        )}
        {embedUrl && !loading && (
          <div className="video-player-wrapper">
            <iframe
              src={embedUrl}
              allowFullScreen
              className="video-player-iframe"
              title={item.title || item.name}
            />
          </div>
        )}
        {details && (
          <div className="video-player-info">
            <h2>{details.title || details.name}</h2>
            {item.media_type === 'tv' && season && episode && (
              <p className="video-player-episode-info">
                Season {season}, Episode {episode}
              </p>
            )}
            {details.overview && <p>{details.overview}</p>}
            {item.media_type === 'tv' && hasNextEpisode && (
              <button className="video-player-next-episode" onClick={onNextEpisode}>
                Next Episode →
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default VideoPlayer;

