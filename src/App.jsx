import { useState } from 'react';

// 1. Our simple list of available movies
const ALL_MOVIES = [
  { id: 1, title: "The Shawshank Redemption" },
  { id: 2, title: "The Wolf Of Wall Street" },
  { id: 3, title: "Interstellar" },
  { id: 4, title: "The Matrix" },
  { id: 5, title: "Pulp Fiction" },
  { id: 6, title: "The Lord of the Rings" },
  { id: 7, title: "Fight Club" },
  { id: 8, title: "The Hunger Games" },
  { id: 9, title: "The Godfather" },
  { id: 10, title: "The Social Network" }
];

export default function App() {
  // 2. This array starts empty. It will hold our chosen movies.
  const [watchlist, setWatchlist] = useState([]);

  // 3. The function that adds a movie to our state array
  const addMovie = (movie) => {
    // Only add it if it's not already in the watchlist
    if (!watchlist.some(item => item.id === movie.id)) {
      setWatchlist([...watchlist, movie]);
    }
  };

  // 4. The function that removes a movie from our state array
  const removeMovie = (id) => {
    setWatchlist(watchlist.filter(item => item.id !== id));
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h1>🎬 Simple Movie App</h1>

      {/* --- SECTION A: BROWSE ALL MOVIES --- */}
      <h2>Available Movies</h2>
      <ul>
        {ALL_MOVIES.map(movie => (
          <li key={movie.id} style={{ marginBottom: '10px' }}>
            {movie.title}{' '}
            <button onClick={() => addMovie(movie)}>Add</button>
          </li>
        ))}
      </ul>

      <hr />

      {/* --- SECTION B: THE WATCHLIST --- */}
      <h2>My Watchlist ({watchlist.length})</h2>
      {watchlist.length === 0 ? <p>Your list is empty.</p> : null}
      <ul>
        {watchlist.map(movie => (
          <li key={movie.id} style={{ marginBottom: '10px' }}>
            {movie.title}{' '}
            <button onClick={() => removeMovie(movie.id)}>Remove</button>
          </li>
        ))}
      </ul>
    </div>
  );
}