
import React, { useState } from "react";
import MovieList from "./components/MovieList";
import Filter from "./components/Filter";
import AddMovie from "./components/AddMovie";

function App() {
  const [movies, setMovies] = useState([
    {
      title: "Inception",
      description: "A thief who steals corporate secrets through dream-sharing.",
      posterURL: "https://m.media-amazon.com/images/I/51v5ZpFyaFL._AC_.jpg",
      rating: 5,
    },
    {
      title: "The Dark Knight",
      description: "Batman faces the Joker in Gotham.",
      posterURL: "https://m.media-amazon.com/images/I/51K8ouYrHeL._AC_.jpg",
      rating: 4,
    },
  ]);

  const [filter, setFilter] = useState({ title: "", rating: 0 });
  const addMovie = (newMovie) => {
    setMovies([...movies, newMovie]);
  };
  const filteredMovies = movies.filter(
    (movie) =>
      movie.title.toLowerCase().includes(filter.title.toLowerCase()) &&
      movie.rating >= filter.rating
  );

  return (
    <div className="App" style={{ padding: "20px" }}>
      <h1>🎥 My Movie App</h1>
      <Filter setFilter={setFilter} />
      <AddMovie addMovie={addMovie} />
      <MovieList movies={filteredMovies} />
    </div>
  );
}

export default App;
