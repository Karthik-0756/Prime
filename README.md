# StreamPrime – Amazon Prime Video Clone

StreamPrime is a movie and TV show browsing application inspired by Amazon Prime Video. It allows users to explore movies across different categories, view movie information, watch trailers, and manage their favourite movies.

The project was built using React, JavaScript, Vite and Tailwind CSS. It includes a dark-themed interface similar to popular streaming platforms, with horizontal movie sections, individual movie pages and a video player.

## Table of Contents

- Project Overview
- Features
- Technologies Used
- Folder Structure
- Pages and Routes
- Movie Collection
- Resources Used
- How the Application Works
- Installation
- Running the Project
- Data Storage
- Responsive Design
- Deployment
- Future Improvements

## Project Overview

The main idea behind StreamPrime is to create a streaming platform where users can browse movies and TV shows without going through multiple steps.

The homepage displays different movie collections such as Trending, Popular, Action, Comedy, Romance, Horror and Sci-Fi. Each movie has its own details page where users can view its poster, description, rating, cast and trailer.

Users can also search for movies, add titles to their watchlist and continue watching from where they stopped.

## Features

**Homepage**
- Main banner with featured movies.
- Automatically changing hero banner.
- Horizontal scrolling movie sections.
- Trending and popular movie collections.
- Different movie categories.
- Popular TV shows.
- Continue Watching section.

**Movie Details**
- Separate details page for each movie.
- Movie poster and background image.
- Movie description, rating and release year.
- Genre, runtime and language information.
- Cast and director details.
- YouTube trailer integration.
- Similar and recommended movies.

**Video Player**
- Separate video player page.
- HTML5 video playback.
- YouTube trailer playback.
- Play and pause controls.
- Volume and mute controls.
- Fullscreen option.
- Playback progress tracking.

**Search**
- Search movies and TV shows.
- Search by movie title.
- Filter search results.
- Search by genre and other available movie information.

**Watchlist**
- Add movies to the watchlist.
- Remove movies from the watchlist.
- Prevent duplicate entries.
- View saved movies in one place.

**Continue Watching**
- Save video playback progress.
- Display progress bars on movie cards.
- Resume playback from the saved timestamp.

**TV Shows**
- Browse TV shows.
- View individual series details.
- Explore seasons and episodes.
- Watch available trailers.

## Technologies Used

| Technology | Usage |
|---|---|
| React.js | Building UI components |
| JavaScript | Application functionality |
| Vite | Project setup and development |
| Tailwind CSS | Styling and responsive layouts |
| React Router DOM | Page navigation |
| Lucide React | Icons |
| Axios | HTTP requests |
| HTML5 Video | Video playback |
| LocalStorage | Saving watchlist and playback progress |

**Development Tools:** Visual Studio Code, Google Chrome, Git, GitHub and Antigravity.

## Folder Structure

```text
Prime/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── BrandLogo/
│   │   ├── Footer/
│   │   ├── Header/
│   │   ├── HeroBanner/
│   │   ├── Loading/
│   │   ├── MovieCard/
│   │   ├── MovieRow/
│   │   ├── SearchBar/
│   │   └── VideoPlayer/
│   ├── context/
│   │   └── WatchlistContext.jsx
│   ├── data/
│   │   └── catalogData.js
│   ├── hooks/
│   │   └── useDebounce.js
│   ├── pages/
│   │   ├── Categories/
│   │   ├── Home/
│   │   ├── LiveTV/
│   │   ├── MovieDetails/
│   │   ├── Movies/
│   │   ├── Player/
│   │   ├── Search/
│   │   ├── TVDetails/
│   │   ├── TVShows/
│   │   └── Watchlist/
│   ├── services/
│   │   └── mediaService.js
│   ├── utils/
│   │   ├── constants.js
│   │   └── formatters.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── vite.config.js
├── .gitignore
└── README.md
```

## Pages and Routes

| Page | Route | Description |
|---|---|---|
| Home | `/` | Displays the main banner and movie collections |
| Movies | `/movies` | Displays movies by category and genre |
| TV Shows | `/tv-shows` | Displays available TV shows |
| Categories | `/categories` | Shows movie categories |
| Movie Details | `/movie/:id` | Displays selected movie information |
| TV Details | `/tv/:id` | Displays series and episode information |
| Video Player | `/watch/:id` | Plays videos and trailers |
| Search | `/search` | Searches movies and TV shows |
| Watchlist | `/watchlist` | Displays saved movies and watching progress |
| Live TV | `/live-tv` | Displays available demo channels |

## Movie Collection

The application contains 42 selected movies divided into seven categories.

| Category | Movies |
|---|---:|
| Trending | 6 |
| Popular Movies | 6 |
| Action | 6 |
| Comedy | 6 |
| Romance | 6 |
| Horror | 6 |
| Sci-Fi | 6 |
| Total | 42 |

The TV show collection includes:

- The Boys
- Fallout
- Breaking Bad
- Stranger Things
- The Last of Us
- Reacher

Movie and TV show information is maintained in the project's catalog data files.

## Resources Used

The following resources are used for movie images, thumbnails, trailers and video playback.

| Resource | Purpose |
|---|---|
| Amazon Media CDN | Movie posters |
| YouTube | Movie trailers |
| YouTube Thumbnail CDN | Video thumbnails |
| TVMaze | TV show images and episode stills |
| Blender Open Movies | Sample video files |

### Sample Movie Trailers

| Movie | Trailer Link |
|---|---|
| Dune: Part Two | [Watch Trailer](https://www.youtube.com/watch?v=Way9Dexny3w) |
| Oppenheimer | [Watch Trailer](https://www.youtube.com/watch?v=uYPbbksJxIg) |
| Spider-Man: Across the Spider-Verse | [Watch Trailer](https://www.youtube.com/watch?v=shW9i6k8cB0) |
| Top Gun: Maverick | [Watch Trailer](https://www.youtube.com/watch?v=qSqVVswa420) |
| The Dark Knight | [Watch Trailer](https://www.youtube.com/watch?v=EXeTwQWrcwY) |
| Inception | [Watch Trailer](https://www.youtube.com/watch?v=YoHD9XEInc0) |
| Interstellar | [Watch Trailer](https://www.youtube.com/watch?v=zSWdZVtXT7E) |

## External Resources

- React: https://react.dev/
- Vite: https://vite.dev/
- Tailwind CSS: https://tailwindcss.com/
- React Router: https://reactrouter.com/
- Lucide React: https://lucide.dev/
- Google Fonts: https://fonts.google.com/
- YouTube: https://www.youtube.com/
- TVMaze: https://www.tvmaze.com/
- IMDb: https://www.imdb.com/
- Blender Open Movies: https://studio.blender.org/films/

## How the Application Works

1. Users open the website and land directly on the homepage.
2. The homepage displays featured movies and different categories.
3. Users select a movie by clicking its poster.
4. The selected movie opens on a separate details page.
5. The details page displays the movie information and trailer.
6. Clicking Watch Now opens the video player.
7. Users can search for movies and TV shows.
8. Favourite movies can be added to the watchlist.
9. Playback progress is saved so users can continue watching later.

## Installation

**Prerequisites**

- Node.js
- npm

**1. Clone the repository**

```bash
git https://github.com/Karthik-0756/Prime
```

**2. Open the project folder**

```bash
cd Prime
```

**3. Install dependencies**

```bash
npm install
```

## Running the Project

Start the development server:

```bash
npm run dev
```

Open the following URL in your browser:

```text
https://prime-mmqr.netlify.app/
```

**Create a production build**

```bash
npm run build
```

**Preview the production build**

```bash
npm run preview
```

## Data Storage

The application uses browser LocalStorage to save watchlist items and video playback progress.

| Storage Key | Purpose |
|---|---|
| `streamprime_watchlist` | Stores saved movies and TV shows |
| `streamprime_continue_watching` | Stores playback timestamps and progress |

The saved information remains available when the user refreshes the browser.

## Responsive Design

The application is designed to work on desktop, tablet and mobile devices.

- Desktop: Full navigation, large banners and horizontal movie sections.
- Tablet: Adjusted movie card sizes and responsive page layouts.
- Mobile: Collapsible navigation, touch-friendly scrolling and responsive movie grids.

## Deployment

The project can be deployed using Netlify.


**Netlify**

1. Connect the GitHub repository.
2. Set the build command to `npm run build`.
3. Set the publish directory to `dist`.
4. Configure SPA redirects.
5. Deploy the project.

Website:https://prime-mmqr.netlify.app/


## Project Information

| Field | Details |
|---|---|
| Project Name | StreamPrime |
| Project | Amazon Prime Video Clone |
| Technologies | React, JavaScript, Vite, Tailwind CSS |
| Developer | Your Name |
| GitHub Repository | Your Repository URL |

---
