import React from "react";

function MovieCard({ title, description, posterURL, rating }) {
  return (
    <div
      style={{
        border: "1px solid #ccc",
        padding: "10px",
        width: "200px",
        margin: "10px",
      }}
    >
      <img
        src={posterURL}
        alt={title}
        style={{ width: "100%", height: "250px", objectFit: "cover" }}
      />
      <h3>{title}</h3>
      <p>{description}</p>
      <p>⭐ {rating}</p>
    </div>
  );
}

export default MovieCard;
