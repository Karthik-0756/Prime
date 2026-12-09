import Watchlist from '../models/Watchlist.js';

export const getWatchlist = async (req, res, next) => {
  try {
    const items = await Watchlist.find({ user: req.user._id }).sort({
      createdAt: -1,
    });

    res.status(200).json({
      success: true,
      count: items.length,
      items,
    });
  } catch (error) {
    next(error);
  }
};

export const addToWatchlist = async (req, res, next) => {
  try {
    const {
      mediaId,
      movieId,
      mediaType = 'movie',
      title,
      posterPath = '',
      backdropPath = '',
      releaseDate = '',
      voteAverage = 0,
      genreIds = [],
      overview = '',
    } = req.body;

    const resolvedId = Number(mediaId ?? movieId);
    if (!resolvedId || Number.isNaN(resolvedId)) {
      res.status(400);
      throw new Error('Valid mediaId is required');
    }

    if (!title || !String(title).trim()) {
      res.status(400);
      throw new Error('Title is required');
    }

    const normalizedType = mediaType === 'tv' ? 'tv' : 'movie';

    const existing = await Watchlist.findOne({
      user: req.user._id,
      mediaId: resolvedId,
      mediaType: normalizedType,
    });

    if (existing) {
      return res.status(409).json({
        success: false,
        message: 'Title is already in your watchlist',
        item: existing,
      });
    }

    const item = await Watchlist.create({
      user: req.user._id,
      mediaId: resolvedId,
      mediaType: normalizedType,
      title: String(title).trim(),
      posterPath,
      backdropPath,
      releaseDate,
      voteAverage: Number(voteAverage) || 0,
      genreIds: Array.isArray(genreIds) ? genreIds : [],
      overview,
    });

    res.status(201).json({
      success: true,
      message: 'Added to Watchlist',
      item,
    });
  } catch (error) {
    next(error);
  }
};

export const removeFromWatchlist = async (req, res, next) => {
  try {
    const mediaId = Number(req.params.movieId);
    if (!mediaId || Number.isNaN(mediaId)) {
      res.status(400);
      throw new Error('Valid movieId parameter is required');
    }

    const query = { user: req.user._id, mediaId };
    if (req.query.mediaType === 'tv' || req.query.mediaType === 'movie') {
      query.mediaType = req.query.mediaType;
    }

    const deleted = await Watchlist.findOneAndDelete(query);
    if (!deleted) {
      res.status(404);
      throw new Error('Watchlist item not found');
    }

    res.status(200).json({
      success: true,
      message: 'Removed from Watchlist',
      mediaId,
      mediaType: deleted.mediaType,
    });
  } catch (error) {
    next(error);
  }
};
