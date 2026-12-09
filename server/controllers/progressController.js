import WatchProgress from '../models/WatchProgress.js';

export const getProgressList = async (req, res, next) => {
  try {
    const items = await WatchProgress.find({ user: req.user._id }).sort({
      lastWatchedAt: -1,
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

export const upsertProgress = async (req, res, next) => {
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
      currentTime,
      duration,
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

    const parsedCurrent = Number(currentTime);
    const parsedDuration = Number(duration);

    if (
      Number.isNaN(parsedCurrent) ||
      parsedCurrent < 0 ||
      Number.isNaN(parsedDuration) ||
      parsedDuration <= 0
    ) {
      res.status(400);
      throw new Error('Valid currentTime and positive duration are required');
    }

    const clampedCurrent = Math.min(parsedCurrent, parsedDuration);
    const progressPercent = Math.min(
      100,
      Math.max(0, Math.round((clampedCurrent / parsedDuration) * 100))
    );
    const normalizedType = mediaType === 'tv' ? 'tv' : 'movie';

    const item = await WatchProgress.findOneAndUpdate(
      {
        user: req.user._id,
        mediaId: resolvedId,
        mediaType: normalizedType,
      },
      {
        $set: {
          title: String(title).trim(),
          posterPath,
          backdropPath,
          releaseDate,
          voteAverage: Number(voteAverage) || 0,
          currentTime: clampedCurrent,
          duration: parsedDuration,
          progressPercent,
          lastWatchedAt: new Date(),
        },
      },
      { new: true, upsert: true, runValidators: true }
    );

    res.status(200).json({
      success: true,
      message: 'Watch progress saved',
      item,
    });
  } catch (error) {
    next(error);
  }
};

export const removeProgress = async (req, res, next) => {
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

    const deleted = await WatchProgress.findOneAndDelete(query);
    if (!deleted) {
      res.status(404);
      throw new Error('Watch progress item not found');
    }

    res.status(200).json({
      success: true,
      message: 'Removed from Continue Watching',
      mediaId,
      mediaType: deleted.mediaType,
    });
  } catch (error) {
    next(error);
  }
};
