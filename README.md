# StreamPrime — Prime Video-Inspired Streaming Web App

An Amazon Prime Video-inspired streaming web application built with React, Vite, Tailwind CSS, React Router DOM, and Lucide React using a curated local catalog (`src/data/catalogData.js`) — no TMDB API key or backend database required.

## Features
- Direct homepage access (no login or registration required)
- Navigation: Home, Movies, TV Shows, Categories, Search, and My Stuff
- Hero Banner carousel, horizontal scrolling category rows (`Trending`, `Popular Movies`, `Action`, `Comedy`, `Romance`, `Horror`, `Sci-Fi`, and `Popular TV Shows`), hover overlays, and responsive layouts
- Dynamic Movie (`/movie/:id`) and TV Show (`/tv/:id`) detail pages with verified posters, backdrops, descriptions, ratings, cast, episodes, and official YouTube trailers
- Video Player (`/watch/:id`) with authorized open-source sample video streams, official YouTube trailer toggle, and custom playback controls
- Watchlist & Continue Watching persisted locally via `localStorage`

## Running Locally
```bash
npm install
npm run dev
```

## Production Build
```bash
npm run build
```
