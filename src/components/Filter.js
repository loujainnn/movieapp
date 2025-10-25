import React, { useState } from "react";

const Filter = ({ setFilter }) => {
  const [title, setTitle] = useState("");
  const [rating, setRating] = useState(0);

  const handleFilter = () => {
    setFilter({ title, rating });
  };

  return (
    <div style={{ marginBottom: "20px" }}>
      <input
        type="text"
        placeholder="Search by title..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <input
        type="number"
        min="0"
        max="5"
        value={rating}
        onChange={(e) => setRating(Number(e.target.value))}
        style={{ marginLeft: "10px" }}
      />
      <button onClick={handleFilter} style={{ marginLeft: "10px" }}>Filter</button>
    </div>
  );
};

export default Filter;
