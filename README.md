# Spotlight — Premium Movie Streaming UI

A pixel-perfect movie streaming web application built with React, TailwindCSS, and TMDB API.

## Features

- **Glassmorphism UI**: Premium design with blur effects and smooth gradients.
- **Splash Screen**: Animated intro with logo.
- **Dynamic Hero Section**: Updates when clicking movie cards or auto-rotates.
- **Trailers**: Watch trailers in a modal via YouTube.
- **Watchlist**: Save your favorite movies (persisted in LocalStorage).
- **Search**: Real-time movie search.
- **Responsive**: Works on desktop and mobile.

## Tech Stack

- React (Vite)
- TailwindCSS
- Framer Motion (Animations)
- Axios (API Requests)
- TMDB API

## Installation

1. Clone the repository.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```

## TMDB Configuration

The API key is already configured in `src/api/tmdb.js`.
If you need to change it, update the `API_KEY` constant in that file.

## Logo Usage

The application uses a generated placeholder logo matching the "blue 3D movie clapper + play button" description. If you have the original asset, place it in `src/assets/spotlight-logo.png` and update `src/components/SplashScreen.jsx` and `Navbar.jsx` to use it.
