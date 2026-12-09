import mongoose from 'mongoose';

const watchProgressSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    mediaId: {
      type: Number,
      required: [true, 'Media ID is required'],
    },
    mediaType: {
      type: String,
      enum: ['movie', 'tv'],
      default: 'movie',
    },
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
    },
    posterPath: {
      type: String,
      default: '',
    },
    backdropPath: {
      type: String,
      default: '',
    },
    releaseDate: {
      type: String,
      default: '',
    },
    voteAverage: {
      type: Number,
      default: 0,
    },
    currentTime: {
      type: Number,
      required: true,
      min: 0,
      default: 0,
    },
    duration: {
      type: Number,
      required: true,
      min: 1,
    },
    progressPercent: {
      type: Number,
      min: 0,
      max: 100,
      default: 0,
    },
    lastWatchedAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

watchProgressSchema.index(
  { user: 1, mediaId: 1, mediaType: 1 },
  { unique: true }
);

const WatchProgress = mongoose.model('WatchProgress', watchProgressSchema);
export default WatchProgress;
