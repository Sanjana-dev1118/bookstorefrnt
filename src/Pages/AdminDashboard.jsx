import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Admin.css";

// Same email as in Login.jsx
const ADMIN_EMAIL = "admin@library.com";

const AdminDashboard = () => {
  const navigate = useNavigate();

  const [books, setBooks] = useState([]);
  const [users, setUsers] = useState([]);

  // Form state for adding book
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");

  // For notifications log (just to show on screen)
  const [notificationLog, setNotificationLog] = useState([]);

  // Load data from localStorage once
  useEffect(() => {
    const storedBooks = JSON.parse(localStorage.getItem("books")) || [];
    setBooks(storedBooks);

    const storedUsers = JSON.parse(localStorage.getItem("users")) || [];
    // Exclude admin (admin is not coming from users signup)
    const filteredUsers = storedUsers.filter(
      (u) => u.email !== ADMIN_EMAIL
    );
    setUsers(filteredUsers);
  }, []);

  // Helpers to save
  const saveBooks = (updatedBooks) => {
    setBooks(updatedBooks);
    localStorage.setItem("books", JSON.stringify(updatedBooks));
  };

  const saveUsers = (updatedUsers) => {
    setUsers(updatedUsers);
    localStorage.setItem("users", JSON.stringify(updatedUsers));
  };

  // ------------------ BOOK FUNCTIONS ------------------ //

  const handleAddBook = (e) => {
    e.preventDefault();
    if (!title.trim() || !author.trim()) return;

    const newBook = {
      id: Date.now(),
      title: title.trim(),
      author: author.trim(),
      status: "available", // available or rented
      rentedBy: "", // user email who rented
      dueDate: "", // ISO date string
    };

    const updatedBooks = [...books, newBook];
    saveBooks(updatedBooks);

    setTitle("");
    setAuthor("");
  };

  // Toggle status + set renter and due date if renting
  const handleToggleStatus = (book) => {
    let updatedBooks;

    if (book.status === "available") {
      // When changing to rented, ask for user email and due date
      const renterEmail = window.prompt(
        "Enter user email who is renting this book:"
      );
      if (!renterEmail) return;

      const dueDateInput = window.prompt(
        "Enter due date (YYYY-MM-DD):"
      );
      if (!dueDateInput) return;

      const rentedBook = {
        ...book,
        status: "rented",
        rentedBy: renterEmail,
        dueDate: dueDateInput,
      };

      updatedBooks = books.map((b) =>
        b.id === book.id ? rentedBook : b
      );
    } else {
      // Changing from rented → available
      const availableBook = {
        ...book,
        status: "available",
        rentedBy: "",
        dueDate: "",
      };

      updatedBooks = books.map((b) =>
        b.id === book.id ? availableBook : b
      );
    }

    saveBooks(updatedBooks);
  };

  const handleDeleteBook = (id) => {
    const updatedBooks = books.filter((book) => book.id !== id);
    saveBooks(updatedBooks);
  };

  // ------------------ USER FUNCTIONS ------------------ //

  const handleBlockUser = (email) => {
    const updatedUsers = users.map((user) =>
      user.email === email ? { ...user, isBlocked: true } : user
    );
    saveUsers(updatedUsers);
  };

  const handleUnblockUser = (email) => {
    const updatedUsers = users.map((user) =>
      user.email === email ? { ...user, isBlocked: false } : user
    );
    saveUsers(updatedUsers);
  };

  const handleDeleteUser = (email) => {
    const updatedUsers = users.filter((user) => user.email !== email);
    saveUsers(updatedUsers);
  };

  // ------------------ NOTIFICATION (SIMULATED EMAIL) ------------------ //

  // Fake email function (frontend-only)
  const sendEmailNotification = (toEmail, subject, message) => {
    // Real app: call backend / email service
    const logEntry = `Email to: ${toEmail} | Subject: ${subject} | Message: ${message}`;
    setNotificationLog((prev) => [...prev, logEntry]);
    console.log(logEntry);
  };

  const handleSendOverdueNotifications = () => {
    const today = new Date().toISOString().slice(0, 10); // YYYY-MM-DD

    const overdueBooks = books.filter(
      (book) =>
        book.status === "rented" &&
        book.dueDate &&
        book.dueDate < today
    );

    if (overdueBooks.length === 0) {
      alert("No overdue books found.");
      return;
    }

    overdueBooks.forEach((book) => {
      if (book.rentedBy) {
        const subject = "Library Rental Period Expired";
        const message = `Your rental period for the book "${book.title}" has expired. Please return it as soon as possible.`;
        sendEmailNotification(book.rentedBy, subject, message);
      }
    });

    alert("Overdue notifications processed (simulated). Check log below.");
  };

  // ------------------ LOGOUT ------------------ //

  const handleLogout = () => {
    localStorage.removeItem("loggedInUser");
    navigate("/login");
  };

  return (
    <div className="admin-container">
      <h1>Admin Dashboard</h1>

      <button className="admin-btn logout-btn">
        Logout
      </button>

      {/* ----------------- BOOK MANAGEMENT ----------------- */}
      <section className="section-box">
        <h2>Manage Books</h2>

        <form onSubmit={handleAddBook} style={{ marginBottom: "20px" }}>
          <input
            type="text"
            placeholder="Book Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            className="admin-input"
          />
          <input
            type="text"
            placeholder="Author Name"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            required
            style={{ marginRight: "10px" }}
          />
          <button className="admin-btn">Add Book</button>
        </form>

        <h3>All Books</h3>
        {books.length === 0 ? (
          <p>No books added yet.</p>
        ) : (
            <table className="admin-table">
            
              <tr>
                <th>Sl No</th>
                <th>Name</th>
                <th>Email</th>
                <th>Blocked?</th>
                <th>Actions</th>
              </tr>
            
            <tbody>
              {users.map((user, index) => (
                <tr key={user.email}>
                  <td>{index + 1}</td>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td>{user.isBlocked ? "Yes" : "No"}</td>
                  <td>
                    {user.isBlocked ? (
                      <button className="admin-btn unblock-btn">Unblock</button>
                    ) : (
                      <button className="admin-btn block-btn">Block</button>
                    )}
                    <button className="admin-btn delete-btn" style={{ marginLeft: "10px" }}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        <button
          style={{ marginTop: "20px" }}
          onClick={handleSendOverdueNotifications}
        >
          Send Overdue Notifications (Simulated Email)
        </button>
      </section>

      {/* ----------------- USER MANAGEMENT ----------------- */}
      <section style={{ marginBottom: "30px" }}>
        <h2>Manage Users</h2>
        {users.length === 0 ? (
          <p>No registered users yet.</p>
        ) : (
          <table border="1" cellPadding="8" cellSpacing="0">
            <thead>
              <tr>
                <th>Sl No</th>
                <th>Name</th>
                <th>Email</th>
                <th>Blocked?</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user, index) => (
                <tr key={user.email}>
                  <td>{index + 1}</td>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td>{user.isBlocked ? "Yes" : "No"}</td>
                  <td>
                    {user.isBlocked ? (
                      <button
                      className="admin-btn unblock-btn"
                      onClick={() => handleUnblockUser(user.email)}
                    >
                      Unblock
                    </button>
                    ) : (
                      <button
                      className="admin-btn block-btn"
                      onClick={() => handleBlockUser(user.email)}
                      >
                       Block
                      </button>
                    )}
                      <button
                      className="admin-btn delete-btn"
                      style={{ marginLeft: "10px" }}
                      onClick={() => handleDeleteUser(user.email)}
                      >
                       Delete
                      </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>

      {/* ----------------- NOTIFICATION LOG ----------------- */}
      <section>
        <h2>Notification Log (Demo)</h2>
        {notificationLog.length === 0 ? (
          <p>No notifications sent yet.</p>
        ) : (
          <ul>
            {notificationLog.map((log, index) => (
              <li key={index}>{log}</li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
};

export default AdminDashboard;


