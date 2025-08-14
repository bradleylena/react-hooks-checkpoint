import React, { useState } from "react";
import MovieList from "./components/MovieList";
import Filter from "./components/Filter";

function App() {
  const [movies, setMovies] = useState([
    {
      title: "Inception",
      description: "A mind-bending thriller by Christopher Nolan.",
      posterURL: "https://m.media-amazon.com/images/I/51A9sl1Z9XL.jpg",
      rating: 5,
    },
    {
      title: "Interstellar",
      description: "Exploring space and time to save humanity.",
      posterURL: "https://m.media-amazon.com/images/I/71n58aO5F1L.jpg",
      rating: 4,
    },
  ]);

  const [filterTitle, setFilterTitle] = useState("");
  const [filterRate, setFilterRate] = useState(0);

  const addMovie = (newMovie) => {
    setMovies([...movies, newMovie]);
  };

  const filteredMovies = movies.filter(
    (movie) =>
      movie.title.toLowerCase().includes(filterTitle.toLowerCase()) &&
      movie.rating >= filterRate
  );

  return (
    <div style={{ padding: "20px" }}>
      <h1>🎬 My Movie App</h1>
      <Filter
        setFilterTitle={setFilterTitle}
        setFilterRate={setFilterRate}
        addMovie={addMovie}
      />
      <MovieList movies={filteredMovies} />
    </div>
  );
}

export default App;
