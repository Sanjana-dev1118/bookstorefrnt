
import React, { useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import "./BooksDetails.css";

const allBooks = [
  { id: 1, title: "Dune", author: "Frank Herbert", isbn: "9780441013593", genre: "Science Fiction", price: 12.99, img: "https://covers.openlibrary.org/b/id/15092781-M.jpg" },
  { id: 2, title: "Project Hail Mary", author: "Andy Weir", isbn: "9780593135204", genre: "Science Fiction", price: 14.5, img: "https://covers.openlibrary.org/b/id/14837125-M.jpg" },
  { id: 3, title: "Frankenstein", author: "Paul", isbn: "9780441013545", genre: "Science Fiction", price: 12.99, img: "https://covers.openlibrary.org/b/id/12752093-M.jpg"},
  // 👉 baki books paste cheyyuka
];

const BooksDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const index = allBooks.findIndex(b => b.id === Number(id));
  const book = allBooks[index];

  const [isRented, setIsRented] = useState(false);
  const [liked, setLiked] = useState(false);
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState("");

  if (!book) {
    return (
      <div className="page">
        <Link to="/home">⬅ Back to Home</Link>
        <h2>Book not found</h2>
      </div>
    );
  }

  return (
    <div className="page">
      <Link className="back-link" to="/home">⬅ Back to Home</Link>

      <h1 className="title">{book.title}</h1>

      {/* 🔥 SINGLE BOX */}
      <div className="book-box">
        {/* LEFT IMAGE */}
        <img src={book.img} alt={book.title} className="book-img" />

        {/* RIGHT DETAILS */}
        <div className="book-info">
          <p><b>ID:</b> {book.id}</p>
          <p><b>Author:</b> {book.author}</p>
          <p><b>Publication Year:</b> 2023</p>
          <p><b>Genre:</b> {book.genre}</p>
          <p><b>ISBN:</b> {book.isbn}</p>
          <p><b>Price:</b> ₹{Math.round(book.price * 83)}</p>
        </div>
      </div>

      {/* NEXT / PREVIOUS */}
      <div className="nav-btns">
        <button
          disabled={index === 0}
          onClick={() => navigate(`/book/${allBooks[index - 1].id}`)}
        >
          ◀ Previous
        </button>
        <button
          disabled={index === allBooks.length - 1}
          onClick={() => navigate(`/book/${allBooks[index + 1].id}`)}
        >
          Next ▶
        </button>
      </div>

      {/* BOTTOM BOXES */}
      <div className="bottom-boxes">
        <div className="small-box">
          <h4>Status</h4>
          <p className={isRented ? "rented" : "available"}>
            {isRented ? "Rented" : "Available"}
          </p>
          <button onClick={() => setIsRented(!isRented)}>
            {isRented ? "Return" : "Rent"}
          </button>
        </div>

        <div className="small-box">
          <h4>Like</h4>
          <button onClick={() => setLiked(!liked)}>
            {liked ? "❤️ Liked" : "🤍 Like"}
          </button>
        </div>

        <div className="small-box">
          <h4>Comments</h4>
          <textarea
            rows="2"
            value={newComment}
            onChange={e => setNewComment(e.target.value)}
          />
          <button
            onClick={() => {
              if (newComment.trim()) {
                setComments([...comments, newComment]);
                setNewComment("");
              }
            }}
          >
            Add
          </button>

          <ul>
            {comments.map((c, i) => <li key={i}>{c}</li>)}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default BooksDetails;