export const getVidSrcMovieUrl = (imdbId) => {
  if (!imdbId) return null;
  return `https://vidsrc-embed.ru/embed/movie/${imdbId}`;
};

export const getVidSrcTVUrl = (imdbId, season = 1, episode = 1) => {
  if (!imdbId) return null;
  return `https://vidsrc-embed.ru/embed/tv/${imdbId}/${season}-${episode}`;
};

export const getVidSrcUrl = (type, imdbId, season = 1, episode = 1) => {
  if (type === 'movie') {
    return getVidSrcMovieUrl(imdbId);
  } else {
    return getVidSrcTVUrl(imdbId, season, episode);
  }
};

