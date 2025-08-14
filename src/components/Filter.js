import React, { useState } from "react";

function Filter({ setFilterTitle, setFilterRate, addMovie }) {
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [posterURL, setPosterURL] = useState("");
  const [rating, setRating] = useState(0);

  const handleAddMovie = () => {
    if (title && desc && posterURL && rating) {
      addMovie({ title, description: desc, posterURL, rating: Number(rating) });
      setTitle("");
      setDesc("");
      setPosterURL("");
      setRating(0);
    } else {
      alert("Please fill all fields");
    }
  };

  return (
    <div style={{ marginBottom: "20px" }}>
      {/* Filter */}
      <input
        type="text"
        placeholder="Filter by title"
        onChange={(e) => setFilterTitle(e.target.value)}
      />
      <input
        type="number"
        placeholder="Min rating"
        onChange={(e) => setFilterRate(Number(e.target.value))}
      />

      {/* Add Movie */}
      <h3>Add New Movie</h3>
      <input
        type="text"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <input
        type="text"
        placeholder="Description"
        value={desc}
        onChange={(e) => setDesc(e.target.value)}
      />
      <input
        type="text"
        placeholder="Poster URL"
        value={posterURL}
        onChange={(e) => setPosterURL(e.target.value)}
      />
      <input
        type="number"
        placeholder="Rating"
        value={rating}
        onChange={(e) => setRating(e.target.value)}
      />
      <button onClick={handleAddMovie}>Add Movie</button>
    </div>
  );
}

export default Filter;
