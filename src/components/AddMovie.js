 import React, { useState } from "react";

const AddMovie = ({ addMovie }) => {
  const [newMovie, setNewMovie] = useState({
    title: "",
    description: "",
    posterURL: "",
    rating: 0,
  });

  const handleChange = (e) => {
    setNewMovie({ ...newMovie, [e.target.name]: e.target.value });
  };

  const handleAdd = () => {
    if (newMovie.title && newMovie.posterURL) {
      addMovie({ ...newMovie, rating: Number(newMovie.rating) });
      setNewMovie({ title: "", description: "", posterURL: "", rating: 0 });
    } else {
      alert("Please fill in title and poster URL.");
    }
  };

  return (
    <div style={{ marginBottom: "30px" }}>
      <h3>Add New Movie</h3>
      <input
        type="text"
        name="title"
        placeholder="Title"
        value={newMovie.title}
        onChange={handleChange}
      />
      <input
        type="text"
        name="description"
        placeholder="Description"
        value={newMovie.description}
        onChange={handleChange}
        style={{ marginLeft: "10px" }}
      />
      <input
        type="text"
        name="posterURL"
        placeholder="Poster URL"
        value={newMovie.posterURL}
        onChange={handleChange}
        style={{ marginLeft: "10px" }}
      />
      <input
        type="number"
        name="rating"
        min="0"
        max="5"
        placeholder="Rating"
        value={newMovie.rating}
        onChange={handleChange}
        style={{ marginLeft: "10px", width: "60px" }}
      />
      <button onClick={handleAdd} style={{ marginLeft: "10px" }}>Add</button>
    </div>
  );
};

export default AddMovie;
