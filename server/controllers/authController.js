import User from '../models/User.js';
import Watchlist from '../models/Watchlist.js';
import WatchProgress from '../models/WatchProgress.js';
import generateToken from '../utils/generateToken.js';
import {
  EMAIL_REGEX,
  validatePasswordStrength,
  sanitizeUser,
} from '../utils/validators.js';

export const registerUser = async (req, res, next) => {
  try {
    const { name, email, password, confirmPassword } = req.body;

    if (!name || !email || !password) {
      res.status(400);
      throw new Error('Full name, email, and password are required');
    }

    const trimmedName = String(name).trim();
    const normalizedEmail = String(email).trim().toLowerCase();

    if (trimmedName.length < 2 || trimmedName.length > 60) {
      res.status(400);
      throw new Error('Full name must be between 2 and 60 characters');
    }

    if (!EMAIL_REGEX.test(normalizedEmail)) {
      res.status(400);
      throw new Error('Please enter a valid email address');
    }

    const passwordError = validatePasswordStrength(password);
    if (passwordError) {
      res.status(400);
      throw new Error(passwordError);
    }

    if (confirmPassword !== undefined && password !== confirmPassword) {
      res.status(400);
      throw new Error('Passwords do not match');
    }

    const existingUser = await User.findOne({ email: normalizedEmail });
    if (existingUser) {
      res.status(409);
      throw new Error('An account with this email already exists');
    }

    const user = await User.create({
      name: trimmedName,
      email: normalizedEmail,
      password,
    });

    const token = generateToken(user._id);

    res.status(201).json({
      success: true,
      message: 'Account created successfully',
      user: sanitizeUser(user),
      token,
    });
  } catch (error) {
    next(error);
  }
};

export const loginUser = async (req, res, next) => {
  try {
    const { email, password, rememberMe } = req.body;

    if (!email || !password) {
      res.status(400);
      throw new Error('Email and password are required');
    }

    const normalizedEmail = String(email).trim().toLowerCase();
    if (!EMAIL_REGEX.test(normalizedEmail)) {
      res.status(400);
      throw new Error('Please enter a valid email address');
    }

    const user = await User.findOne({ email: normalizedEmail }).select(
      '+password'
    );
    if (!user || !(await user.matchPassword(password))) {
      res.status(401);
      throw new Error('Invalid email or password');
    }

    const token = generateToken(user._id, Boolean(rememberMe));

    res.status(200).json({
      success: true,
      message: 'Signed in successfully',
      user: sanitizeUser(user),
      token,
    });
  } catch (error) {
    next(error);
  }
};

export const getUserProfile = async (req, res, next) => {
  try {
    const [watchlistCount, progressCount] = await Promise.all([
      Watchlist.countDocuments({ user: req.user._id }),
      WatchProgress.countDocuments({ user: req.user._id }),
    ]);

    res.status(200).json({
      success: true,
      user: sanitizeUser(req.user),
      stats: {
        watchlistCount,
        continueWatchingCount: progressCount,
      },
    });
  } catch (error) {
    next(error);
  }
};
