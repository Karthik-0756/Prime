export const formatYear = (dateString) => {
  if (!dateString) return 'N/A';
  const year = String(dateString).slice(0, 4);
  return /^\d{4}$/.test(year) ? year : 'N/A';
};

export const formatRuntime = (minutes) => {
  if (!minutes || Number.isNaN(Number(minutes))) return 'N/A';
  const hrs = Math.floor(minutes / 60);
  const mins = minutes % 60;
  if (hrs === 0) return `${mins}m`;
  if (mins === 0) return `${hrs}h`;
  return `${hrs}h ${mins}m`;
};

export const formatRating = (voteAverage) => {
  if (!voteAverage || Number(voteAverage) <= 0) return 'NR';
  return Number(voteAverage).toFixed(1);
};

export const formatDurationTime = (seconds) => {
  if (!seconds || Number.isNaN(seconds) || seconds < 0) return '0:00';
  const total = Math.floor(seconds);
  const hrs = Math.floor(total / 3600);
  const mins = Math.floor((total % 3600) / 60);
  const secs = total % 60;
  if (hrs > 0) {
    return `${hrs}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }
  return `${mins}:${String(secs).padStart(2, '0')}`;
};

export const getGenreNames = (genreList = [], genresArray = []) => {
  const source =
    Array.isArray(genresArray) && genresArray.length > 0
      ? genresArray
      : Array.isArray(genreList)
        ? genreList
        : [];
  return source
    .map((g) => (typeof g === 'string' ? g : g?.name))
    .filter(Boolean);
};

export const getSampleStreamForId = (id, streams) => {
  const numeric = Math.abs(Number(id) || 0);
  return streams[numeric % streams.length];
};
