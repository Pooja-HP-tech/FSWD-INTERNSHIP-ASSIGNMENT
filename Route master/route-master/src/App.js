import React, { useEffect, useState } from "react";

function App() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:5000/books")
      .then((res) => res.json())
      .then((data) => {
        setBooks(data);
        setLoading(false);
      })
      .catch((err) => {
        console.log("Error:", err);
        setLoading(false);
      });
  }, []);

  return (
    <div className="container">
      <h1>📚 Book Store</h1>

      {loading ? (
        <p>Loading data...</p>
      ) : books.length === 0 ? (
        <p>No books available</p>
      ) : (
        <ul>
          {books.map((book) => (
            <li key={book.id}>
              {book.title} (Author ID: {book.authorId})
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;