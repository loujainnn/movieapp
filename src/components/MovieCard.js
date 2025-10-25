import React from "react";

const MovieCard = ({ movie }) => {
  return (
    <div style={{
      border: "1px solid #ccc",
      borderRadius: "8px",
      padding: "10px",
      width: "250px",
      textAlign: "center",
      backgroundColor: "#f9f9f9"
    }}>
      <img src={movie.posterURL} alt={movie.title} style={{ width: "100%", borderRadius: "8px" }} />
      <h3>{movie.title}</h3>
      <p>{movie.description}</p>
      <p>⭐ {movie.rating}</p>
    </div>
  );
};

export default MovieCard;
