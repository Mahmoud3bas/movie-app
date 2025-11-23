# Movie & TV Series Search App

A React web application that allows you to search for movies and TV series, watch them via VidSrc embed, and translate text between Arabic and English.

## Features

- 🔍 Search for movies and TV series using TMDB API
- 🎬 Watch movies and TV shows via VidSrc embed player
- 🌐 Translate text between Arabic and English using LibreTranslate API
- 📱 Responsive design for desktop, tablet, and mobile
- ⚡ Fast search with debounced input

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- TMDB API key (free at [themoviedb.org](https://www.themoviedb.org/))

## Setup

1. **Clone or navigate to the project directory**
   ```bash
   cd movie-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create a `.env` file in the root directory**
   ```bash
   touch .env
   ```

4. **Add your TMDB API key to the `.env` file**
   ```
   VITE_TMDB_API_KEY=your_tmdb_api_key_here
   ```
   
   To get a TMDB API key:
   - Go to [themoviedb.org](https://www.themoviedb.org/)
   - Create an account
   - Go to Settings > API
   - Request an API key
   - Copy your API key and add it to the `.env` file

5. **Start the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   Navigate to `http://localhost:5173` (or the port shown in the terminal)

## Usage

1. **Search for Movies/TV Series**
   - Type in the search bar to find movies or TV series
   - Results will appear automatically as you type (debounced)

2. **Watch Content**
   - Click on any movie or TV series card
   - The video player will open in a modal
   - Videos are embedded from VidSrc

3. **Translate Text**
   - Scroll down to the Translation Tool section
   - Enter text in either Arabic or English
   - Select source and target languages
   - Click "Translate" to get the translation
   - Use "Swap Languages" to quickly switch between languages

## Project Structure

```
movie-app/
├── src/
│   ├── components/       # React components
│   │   ├── SearchBar.jsx
│   │   ├── MovieCard.jsx
│   │   ├── VideoPlayer.jsx
│   │   ├── TranslationTool.jsx
│   │   └── LoadingSpinner.jsx
│   ├── services/          # API services
│   │   ├── tmdbApi.js
│   │   ├── vidsrcApi.js
│   │   └── translationApi.js
│   ├── hooks/             # Custom React hooks
│   │   └── useDebounce.js
│   ├── App.jsx            # Main app component
│   └── main.jsx           # Entry point
├── .env                   # Environment variables (not in git)
└── package.json
```

## Technologies Used

- **React** - UI library
- **Vite** - Build tool and dev server
- **Axios** - HTTP client
- **TMDB API** - Movie/TV database
- **VidSrc API** - Video streaming
- **LibreTranslate API** - Translation service

## Notes

- The app requires an active internet connection
- Some movies/TV shows may not have available streams
- Translation API is rate-limited (free tier)
- VidSrc embed URLs use the domain `vidsrc-embed.ru`

## License

MIT
