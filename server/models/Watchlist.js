import mongoose from 'mongoose';

const watchlistSchema = new mongoose.Schema(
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
    genreIds: {
      type: [Number],
      default: [],
    },
    overview: {
      type: String,
      default: '',
    },
  },
  { timestamps: true }
);

watchlistSchema.index({ user: 1, mediaId: 1, mediaType: 1 }, { unique: true });

const Watchlist = mongoose.model('Watchlist', watchlistSchema);
export default Watchlist;
