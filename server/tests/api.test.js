import { describe, it, before, after } from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import bcrypt from 'bcryptjs';
import mongoose from 'mongoose';

process.env.NODE_ENV = 'test';
process.env.JWT_SECRET = 'test_jwt_secret_key_for_streamprime_2026';

const { default: app } = await import('../server.js');
const { default: User } = await import('../models/User.js');
const { default: Watchlist } = await import('../models/Watchlist.js');
const { default: WatchProgress } = await import('../models/WatchProgress.js');

const usersStore = [];
const watchlistStore = [];
const progressStore = [];

let server;
let baseUrl;
let authToken;

const request = async (path, options = {}) => {
  const res = await fetch(`${baseUrl}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
  });
  const data = await res.json();
  return { status: res.status, data };
};

describe('StreamPrime Backend API Tests (Express + JWT + bcrypt + Mongoose schemas)', () => {
  before(async () => {
    // Stub Mongoose model query methods in test harness (no MongoDB daemon available in sandbox)
    User.findOne = (query) => {
      const found = usersStore.find((u) => u.email === query.email) || null;
      return {
        select: async () => found,
        then: (resolve, reject) => Promise.resolve(found).then(resolve, reject),
      };
    };

    User.findById = (id) => {
      const found =
        usersStore.find((u) => String(u._id) === String(id)) || null;
      return {
        select: async () => found,
      };
    };

    User.create = async ({ name, email, password }) => {
      const doc = new User({ name, email, password });
      const validationErr = doc.validateSync();
      if (validationErr) throw validationErr;

      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(password, salt);

      const record = {
        _id: new mongoose.Types.ObjectId(),
        name,
        email,
        password: hashedPassword,
        avatar: '',
        createdAt: new Date(),
        matchPassword: (candidate) => bcrypt.compare(candidate, hashedPassword),
      };
      usersStore.push(record);
      return record;
    };

    Watchlist.countDocuments = async ({ user }) =>
      watchlistStore.filter((w) => String(w.user) === String(user)).length;

    Watchlist.find = ({ user }) => {
      const filtered = watchlistStore
        .filter((w) => String(w.user) === String(user))
        .sort((a, b) => b.createdAt - a.createdAt);
      return {
        sort: async () => filtered,
      };
    };

    Watchlist.findOne = async ({ user, mediaId, mediaType }) =>
      watchlistStore.find(
        (w) =>
          String(w.user) === String(user) &&
          w.mediaId === mediaId &&
          w.mediaType === mediaType
      ) || null;

    Watchlist.create = async (payload) => {
      const doc = new Watchlist(payload);
      const validationErr = doc.validateSync();
      if (validationErr) throw validationErr;
      const record = {
        ...doc.toObject(),
        createdAt: new Date(),
      };
      watchlistStore.push(record);
      return record;
    };

    Watchlist.findOneAndDelete = async (query) => {
      const idx = watchlistStore.findIndex(
        (w) =>
          String(w.user) === String(query.user) &&
          w.mediaId === query.mediaId &&
          (!query.mediaType || w.mediaType === query.mediaType)
      );
      if (idx === -1) return null;
      const [removed] = watchlistStore.splice(idx, 1);
      return removed;
    };

    WatchProgress.countDocuments = async ({ user }) =>
      progressStore.filter((p) => String(p.user) === String(user)).length;

    WatchProgress.find = ({ user }) => {
      const filtered = progressStore
        .filter((p) => String(p.user) === String(user))
        .sort((a, b) => b.lastWatchedAt - a.lastWatchedAt);
      return {
        sort: async () => filtered,
      };
    };

    WatchProgress.findOneAndUpdate = async (filter, update) => {
      const existing = progressStore.find(
        (p) =>
          String(p.user) === String(filter.user) &&
          p.mediaId === filter.mediaId &&
          p.mediaType === filter.mediaType
      );
      if (existing) {
        Object.assign(existing, update.$set);
        return existing;
      }
      const record = {
        _id: new mongoose.Types.ObjectId(),
        ...filter,
        ...update.$set,
      };
      const doc = new WatchProgress(record);
      const validationErr = doc.validateSync();
      if (validationErr) throw validationErr;
      progressStore.push(record);
      return record;
    };

    WatchProgress.findOneAndDelete = async (query) => {
      const idx = progressStore.findIndex(
        (p) =>
          String(p.user) === String(query.user) &&
          p.mediaId === query.mediaId &&
          (!query.mediaType || p.mediaType === query.mediaType)
      );
      if (idx === -1) return null;
      const [removed] = progressStore.splice(idx, 1);
      return removed;
    };

    server = http.createServer(app);
    await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
    const { port } = server.address();
    baseUrl = `http://127.0.0.1:${port}`;
  });

  after(async () => {
    await new Promise((resolve) => server?.close(resolve));
  });

  it('GET /api/health returns service status and unknown routes return 404', async () => {
    const health = await request('/api/health');
    assert.equal(health.status, 200);
    assert.equal(health.data.success, true);

    const missing = await request('/api/nonexistent');
    assert.equal(missing.status, 404);
  });

  it('POST /api/auth/register validates email, password strength, and confirmPassword', async () => {
    const badEmail = await request('/api/auth/register', {
      method: 'POST',
      body: JSON.stringify({
        name: 'Jane Doe',
        email: 'not-an-email',
        password: 'Password123',
        confirmPassword: 'Password123',
      }),
    });
    assert.equal(badEmail.status, 400);

    const weakPwd = await request('/api/auth/register', {
      method: 'POST',
      body: JSON.stringify({
        name: 'Jane Doe',
        email: 'jane@example.com',
        password: 'weak',
        confirmPassword: 'weak',
      }),
    });
    assert.equal(weakPwd.status, 400);

    const mismatch = await request('/api/auth/register', {
      method: 'POST',
      body: JSON.stringify({
        name: 'Jane Doe',
        email: 'jane@example.com',
        password: 'Password123',
        confirmPassword: 'Password456',
      }),
    });
    assert.equal(mismatch.status, 400);
  });

  it('POST /api/auth/register hashes password with bcrypt and returns JWT', async () => {
    const res = await request('/api/auth/register', {
      method: 'POST',
      body: JSON.stringify({
        name: 'Alex Mercer',
        email: 'alex@example.com',
        password: 'Password123',
        confirmPassword: 'Password123',
      }),
    });

    assert.equal(res.status, 201);
    assert.equal(res.data.success, true);
    assert.ok(res.data.token);
    assert.equal(res.data.user.email, 'alex@example.com');
    assert.equal(res.data.user.password, undefined);
    assert.ok(usersStore[0].password.startsWith('$2'));
  });

  it('POST /api/auth/login verifies credentials and GET /api/auth/profile enforces JWT', async () => {
    const badLogin = await request('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({
        email: 'alex@example.com',
        password: 'WrongPassword1',
      }),
    });
    assert.equal(badLogin.status, 401);

    const goodLogin = await request('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({
        email: 'alex@example.com',
        password: 'Password123',
        rememberMe: true,
      }),
    });
    assert.equal(goodLogin.status, 200);
    assert.ok(goodLogin.data.token);
    authToken = goodLogin.data.token;

    const unauthProfile = await request('/api/auth/profile');
    assert.equal(unauthProfile.status, 401);

    const profile = await request('/api/auth/profile', {
      headers: { Authorization: `Bearer ${authToken}` },
    });
    assert.equal(profile.status, 200);
    assert.equal(profile.data.user.email, 'alex@example.com');
  });

  it('Watchlist APIs enforce auth, prevent duplicates, and handle CRUD', async () => {
    const unauth = await request('/api/watchlist');
    assert.equal(unauth.status, 401);

    const added = await request('/api/watchlist', {
      method: 'POST',
      headers: { Authorization: `Bearer ${authToken}` },
      body: JSON.stringify({
        mediaId: 550,
        mediaType: 'movie',
        title: 'Fight Club',
        posterPath: '/pB8BM7pdSp6B6Ih7QZ4DrQ3PmJK.jpg',
        releaseDate: '1999-10-15',
        voteAverage: 8.4,
      }),
    });
    assert.equal(added.status, 201);

    const duplicate = await request('/api/watchlist', {
      method: 'POST',
      headers: { Authorization: `Bearer ${authToken}` },
      body: JSON.stringify({
        mediaId: 550,
        mediaType: 'movie',
        title: 'Fight Club',
      }),
    });
    assert.equal(duplicate.status, 409);

    const list = await request('/api/watchlist', {
      headers: { Authorization: `Bearer ${authToken}` },
    });
    assert.equal(list.status, 200);
    assert.equal(list.data.count, 1);

    const deleted = await request('/api/watchlist/550?mediaType=movie', {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${authToken}` },
    });
    assert.equal(deleted.status, 200);
  });

  it('Progress APIs upsert playback time, compute percentage, and delete cleanly', async () => {
    const saved = await request('/api/progress', {
      method: 'POST',
      headers: { Authorization: `Bearer ${authToken}` },
      body: JSON.stringify({
        mediaId: 157336,
        mediaType: 'movie',
        title: 'Interstellar',
        currentTime: 300,
        duration: 1200,
      }),
    });
    assert.equal(saved.status, 200);
    assert.equal(saved.data.item.progressPercent, 25);

    const updated = await request('/api/progress', {
      method: 'POST',
      headers: { Authorization: `Bearer ${authToken}` },
      body: JSON.stringify({
        mediaId: 157336,
        mediaType: 'movie',
        title: 'Interstellar',
        currentTime: 600,
        duration: 1200,
      }),
    });
    assert.equal(updated.status, 200);
    assert.equal(updated.data.item.progressPercent, 50);

    const list = await request('/api/progress', {
      headers: { Authorization: `Bearer ${authToken}` },
    });
    assert.equal(list.status, 200);
    assert.equal(list.data.count, 1);

    const deleted = await request('/api/progress/157336?mediaType=movie', {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${authToken}` },
    });
    assert.equal(deleted.status, 200);
  });
});
