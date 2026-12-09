import {
  MOVIES_DATA,
  TV_SHOWS_DATA,
  MOVIE_CATEGORIES,
} from '../data/catalogData';

export const getBackdropUrl = (path) => {
  if (!path) return '';
  return path;
};

export const getPosterUrl = (path) => {
  if (!path) return '';
  return path;
};

export const getProfileUrl = (path) => {
  if (!path) return '';
  return path;
};

export const normalizeMediaItem = (item, forcedType) => {
  if (!item) return null;
  const mediaType = forcedType || item.mediaType || item.media_type || 'movie';
  const genres = item.genres || item.genreIds || item.genre_ids || [];

  return {
    ...item,
    id: Number(item.id ?? item.mediaId),
    mediaId: Number(item.id ?? item.mediaId),
    mediaType,
    title: item.title || item.name || 'Untitled',
    release_date: item.releaseDate || item.release_date || item.first_air_date || '',
    poster_path: item.poster || item.poster_path || item.posterPath || '',
    backdrop_path: item.backdrop || item.backdrop_path || item.backdropPath || '',
    vote_average: Number(item.rating ?? item.vote_average ?? item.voteAverage ?? 0),
    genres,
    genre_ids: genres,
  };
};

export const getAllMovies = () =>
  MOVIES_DATA.map((m) => normalizeMediaItem(m, 'movie'));

export const getAllTVShows = () =>
  TV_SHOWS_DATA.map((s) => normalizeMediaItem(s, 'tv'));

export const getMoviesByCategory = (categoryName) =>
  MOVIES_DATA.filter((m) => m.category === categoryName).map((m) =>
    normalizeMediaItem(m, 'movie')
  );

export const getMoviesByGenre = (genreName) => {
  if (!genreName) return getAllMovies();
  const normalized = genreName.toLowerCase();
  return MOVIES_DATA.filter(
    (m) =>
      m.category.toLowerCase() === normalized ||
      m.genres.some((g) => g.toLowerCase() === normalized)
  ).map((m) => normalizeMediaItem(m, 'movie'));
};

export const getTVShowsByGenre = (genreName) => {
  if (!genreName) return getAllTVShows();
  const normalized = genreName.toLowerCase();
  return TV_SHOWS_DATA.filter((s) =>
    s.genres.some((g) => g.toLowerCase() === normalized)
  ).map((s) => normalizeMediaItem(s, 'tv'));
};

export const getMovieCategories = () => MOVIE_CATEGORIES;

export const getMovieGenres = () => {
  const unique = new Set();
  MOVIES_DATA.forEach((m) => m.genres.forEach((g) => unique.add(g)));
  return Array.from(unique)
    .sort()
    .map((name) => ({ id: name, name }));
};

export const getTVGenres = () => {
  const unique = new Set();
  TV_SHOWS_DATA.forEach((s) => s.genres.forEach((g) => unique.add(g)));
  return Array.from(unique)
    .sort()
    .map((name) => ({ id: name, name }));
};

export const getMovieById = (movieId) => {
  const numId = Number(movieId);
  const raw = MOVIES_DATA.find((m) => m.id === numId);
  if (!raw) return null;

  const movie = normalizeMediaItem(raw, 'movie');

  const similar = MOVIES_DATA.filter(
    (m) =>
      m.id !== numId &&
      (m.category === raw.category ||
        m.genres.some((g) => raw.genres.includes(g)))
  )
    .slice(0, 8)
    .map((m) => normalizeMediaItem(m, 'movie'));

  const recommendations = [...MOVIES_DATA]
    .filter((m) => m.id !== numId)
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 8)
    .map((m) => normalizeMediaItem(m, 'movie'));

  return {
    ...movie,
    genres: raw.genres.map((name) => ({ id: name, name })),
    runtime: raw.runtime,
    original_language: raw.originalLanguage || 'en',
    popularity: raw.popularity || Math.round(raw.rating * 100),
    director: raw.director,
    videos: raw.youtubeId
      ? [
          {
            id: raw.youtubeId,
            key: raw.youtubeId,
            site: 'YouTube',
            type: 'Trailer',
            official: true,
            name: raw.trailerTitle || `${raw.title} Official Trailer`,
          },
        ]
      : [],
    credits: {
      cast: raw.cast || [],
      crew: raw.director ? [{ name: raw.director, job: 'Director' }] : [],
    },
    similar,
    recommendations,
  };
};

export const getTVById = (tvId) => {
  const numId = Number(tvId);
  const raw = TV_SHOWS_DATA.find((s) => s.id === numId);
  if (!raw) return null;

  const show = normalizeMediaItem(raw, 'tv');
  const similar = TV_SHOWS_DATA.filter((s) => s.id !== numId).map((s) =>
    normalizeMediaItem(s, 'tv')
  );

  return {
    ...show,
    genres: raw.genres.map((name) => ({ id: name, name })),
    number_of_seasons: raw.seasons?.length || 1,
    number_of_episodes: (raw.seasons || []).reduce(
      (sum, s) => sum + (s.episodes?.length || 0),
      0
    ),
    seasons: raw.seasons || [],
    original_language: raw.originalLanguage || 'English',
    videos: raw.youtubeId
      ? [
          {
            id: raw.youtubeId,
            key: raw.youtubeId,
            site: 'YouTube',
            type: 'Trailer',
            official: true,
            name: raw.trailerTitle || `${raw.title} Official Trailer`,
          },
        ]
      : [],
    credits: {
      cast: raw.cast || [],
      crew: [],
    },
    similar,
    recommendations: similar,
  };
};

export const getTVSeasonEpisodes = (tvId, seasonNumber) => {
  const numId = Number(tvId);
  const raw = TV_SHOWS_DATA.find((s) => s.id === numId);
  if (!raw) return [];
  const season = (raw.seasons || []).find(
    (s) => s.season_number === Number(seasonNumber)
  );
  return season?.episodes || [];
};

export const searchCatalog = (query) => {
  const q = (query || '').trim().toLowerCase();
  if (!q) return [];

  const allItems = [...getAllMovies(), ...getAllTVShows()];
  return allItems.filter((item) => {
    const titleMatch = item.title.toLowerCase().includes(q);
    const categoryMatch = (item.category || '').toLowerCase().includes(q);
    const overviewMatch = (item.overview || '').toLowerCase().includes(q);
    const directorMatch = (item.director || '').toLowerCase().includes(q);
    const genreMatch = (item.genres || []).some((g) =>
      String(typeof g === 'string' ? g : g.name)
        .toLowerCase()
        .includes(q)
    );
    const castMatch = (item.cast || []).some((c) =>
      String(c.name || '')
        .toLowerCase()
        .includes(q)
    );
    return (
      titleMatch ||
      categoryMatch ||
      genreMatch ||
      directorMatch ||
      castMatch ||
      overviewMatch
    );
  });
};

export const pickOfficialTrailer = (videos = []) => {
  if (!Array.isArray(videos) || videos.length === 0) return null;
  return videos.find((v) => v.site === 'YouTube' && v.key) || null;
};
