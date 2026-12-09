import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
} from 'react';

const WATCHLIST_STORAGE_KEY = 'streamprime_watchlist';
const PROGRESS_STORAGE_KEY = 'streamprime_continue_watching';

const readStorageArray = (key) => {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

const writeStorageArray = (key, items) => {
  try {
    localStorage.setItem(key, JSON.stringify(items));
  } catch (err) {
    console.error(`Failed to persist ${key} to localStorage:`, err.message);
  }
};

const normalizeWatchlistPayload = (mediaItem) => {
  const mediaId = Number(mediaItem.id ?? mediaItem.mediaId);
  const mediaType =
    mediaItem.mediaType ||
    mediaItem.media_type ||
    (mediaItem.first_air_date ? 'tv' : 'movie');

  return {
    mediaId,
    id: mediaId,
    mediaType,
    title: mediaItem.title || mediaItem.name || 'Untitled',
    posterPath: mediaItem.poster_path || mediaItem.posterPath || '',
    poster_path: mediaItem.poster_path || mediaItem.posterPath || '',
    backdropPath: mediaItem.backdrop_path || mediaItem.backdropPath || '',
    backdrop_path: mediaItem.backdrop_path || mediaItem.backdropPath || '',
    releaseDate:
      mediaItem.release_date ||
      mediaItem.first_air_date ||
      mediaItem.releaseDate ||
      '',
    release_date:
      mediaItem.release_date ||
      mediaItem.first_air_date ||
      mediaItem.releaseDate ||
      '',
    voteAverage: Number(mediaItem.vote_average ?? mediaItem.voteAverage ?? 0),
    vote_average: Number(mediaItem.vote_average ?? mediaItem.voteAverage ?? 0),
    genreIds: mediaItem.genre_ids || mediaItem.genreIds || [],
    genre_ids: mediaItem.genre_ids || mediaItem.genreIds || [],
    overview: mediaItem.overview || '',
    addedAt: new Date().toISOString(),
  };
};

const WatchlistContext = createContext(null);

export function WatchlistProvider({ children }) {
  const [watchlist, setWatchlist] = useState(() =>
    readStorageArray(WATCHLIST_STORAGE_KEY)
  );
  const [continueWatching, setContinueWatching] = useState(() =>
    readStorageArray(PROGRESS_STORAGE_KEY).sort(
      (a, b) => new Date(b.lastWatchedAt || 0) - new Date(a.lastWatchedAt || 0)
    )
  );

  useEffect(() => {
    writeStorageArray(WATCHLIST_STORAGE_KEY, watchlist);
  }, [watchlist]);

  useEffect(() => {
    writeStorageArray(PROGRESS_STORAGE_KEY, continueWatching);
  }, [continueWatching]);

  const isInWatchlist = useCallback(
    (mediaId, mediaType) => {
      const targetId = Number(mediaId);
      return watchlist.some(
        (item) =>
          Number(item.mediaId) === targetId &&
          (!mediaType || item.mediaType === mediaType)
      );
    },
    [watchlist]
  );

  const addWatchlistItem = useCallback((mediaItem) => {
    const normalized = normalizeWatchlistPayload(mediaItem);
    if (!normalized.mediaId || Number.isNaN(normalized.mediaId)) return null;

    setWatchlist((prev) => {
      const exists = prev.some(
        (i) =>
          Number(i.mediaId) === normalized.mediaId &&
          i.mediaType === normalized.mediaType
      );
      if (exists) return prev;
      return [normalized, ...prev];
    });
    return normalized;
  }, []);

  const removeWatchlistItem = useCallback((mediaId, mediaType = 'movie') => {
    const targetId = Number(mediaId);
    setWatchlist((prev) =>
      prev.filter(
        (i) =>
          !(
            Number(i.mediaId) === targetId &&
            (!mediaType || i.mediaType === mediaType)
          )
      )
    );
  }, []);

  const toggleWatchlist = useCallback(
    async (mediaItem) => {
      const mediaId = Number(mediaItem.id ?? mediaItem.mediaId);
      const mediaType =
        mediaItem.mediaType ||
        mediaItem.media_type ||
        (mediaItem.first_air_date ? 'tv' : 'movie');

      if (isInWatchlist(mediaId, mediaType)) {
        removeWatchlistItem(mediaId, mediaType);
        return false;
      }
      addWatchlistItem({ ...mediaItem, mediaType });
      return true;
    },
    [isInWatchlist, addWatchlistItem, removeWatchlistItem]
  );

  const getItemProgress = useCallback(
    (mediaId, mediaType) => {
      const targetId = Number(mediaId);
      return (
        continueWatching.find(
          (item) =>
            Number(item.mediaId) === targetId &&
            (!mediaType || item.mediaType === mediaType)
        ) || null
      );
    },
    [continueWatching]
  );

  const saveProgress = useCallback((payload) => {
    const mediaId = Number(payload.mediaId ?? payload.id);
    const mediaType = payload.mediaType === 'tv' ? 'tv' : 'movie';
    const duration = Number(payload.duration);
    const currentTime = Math.max(0, Number(payload.currentTime) || 0);

    if (!mediaId || Number.isNaN(mediaId) || !duration || duration <= 0) {
      return null;
    }

    const clampedCurrent = Math.min(currentTime, duration);
    const progressPercent = Math.min(
      100,
      Math.max(0, Math.round((clampedCurrent / duration) * 100))
    );

    const record = {
      mediaId,
      id: mediaId,
      mediaType,
      title: payload.title || 'Untitled',
      posterPath: payload.posterPath || payload.poster_path || '',
      poster_path: payload.posterPath || payload.poster_path || '',
      backdropPath: payload.backdropPath || payload.backdrop_path || '',
      backdrop_path: payload.backdropPath || payload.backdrop_path || '',
      releaseDate: payload.releaseDate || payload.release_date || '',
      release_date: payload.releaseDate || payload.release_date || '',
      voteAverage: Number(payload.voteAverage ?? payload.vote_average ?? 0),
      vote_average: Number(payload.voteAverage ?? payload.vote_average ?? 0),
      currentTime: clampedCurrent,
      duration,
      progressPercent,
      lastWatchedAt: new Date().toISOString(),
    };

    setContinueWatching((prev) => [
      record,
      ...prev.filter(
        (i) =>
          !(
            Number(i.mediaId) === mediaId &&
            i.mediaType === mediaType
          )
      ),
    ]);

    return record;
  }, []);

  const removeProgressItem = useCallback((mediaId, mediaType = 'movie') => {
    const targetId = Number(mediaId);
    setContinueWatching((prev) =>
      prev.filter(
        (i) =>
          !(
            Number(i.mediaId) === targetId &&
            (!mediaType || i.mediaType === mediaType)
          )
      )
    );
  }, []);

  const value = {
    watchlist,
    continueWatching,
    loading: false,
    isInWatchlist,
    toggleWatchlist,
    addWatchlistItem,
    removeWatchlistItem,
    getItemProgress,
    saveProgress,
    removeProgressItem,
  };

  return (
    <WatchlistContext.Provider value={value}>
      {children}
    </WatchlistContext.Provider>
  );
}

export function useWatchlist() {
  const context = useContext(WatchlistContext);
  if (!context) {
    throw new Error('useWatchlist must be used within a WatchlistProvider');
  }
  return context;
}
