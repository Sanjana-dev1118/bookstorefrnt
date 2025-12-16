import React, { useState, useEffect } from "react";
import "./Admin.css";

const AdminDashboard = () => {
  const [active, setActive] = useState("dashboard");

  return (
    <>
      {/* HEADER */}
      <div className="header">
        <h1 className="heading">
          <strong>Admin Dashboard</strong>
        </h1>

        {/* Logout only in main dashboard */}
        {active === "dashboard" && (
          <button
            className="logout"
            onClick={() => (window.location.href = "/")}
          >
            Logout
          </button>
        )}
      </div>

      {/* DASHBOARD CARDS */}
      
  {active === "dashboard" && (
    <div className="dashboard">
      
  
      <div className="grid">
        <div className="dash-card" onClick={() => setActive("addBook")}>
          <span className="icon">📘</span>
          <p>Add Books</p>
        </div>
  
        <div className="dash-card" onClick={() => setActive("users")}>
          <span className="icon">👥</span>
          <p>Manage Users</p>
        </div>
  
        <div className="dash-card" onClick={() => setActive("rentals")}>
          <span className="icon">🛒</span>
          <p>Rental Management</p>
        </div>
  
        <div className="dash-card" onClick={() => setActive("email")}>
          <span className="icon">📧</span>
          <p>Email Notification</p>
        </div>
      </div>
    </div>
  )}

      {active === "addBook" && <AddBook setActive={setActive} />}
      {active === "users" && <ManageUsers setActive={setActive} />}
      {active === "rentals" && <Rentals setActive={setActive} />}
      {active === "email" && <EmailNotify setActive={setActive} />}
    </>
  );
};

export default AdminDashboard;

/* ================= ADD BOOK ================= */
const AddBook = ({ setActive }) => {
  return (
    <div className="container">
      <h2 className="page-title">Add Book</h2>

      <div className="form-box">
        <input placeholder="Unique Book ID" />
        <input placeholder="Book Title" />
        <input placeholder="Author Name" />
        <input placeholder="ISBN Number" />
        <input placeholder="Publication Year" />
        <input placeholder="Genre" />
      </div>

      <div className="btn-group">
        <button className="primary">Add Book</button>
        <button className="back" onClick={() => setActive("dashboard")}>
          Back
        </button>
      </div>
    </div>
  );
};

/* ================= MANAGE USERS ================= */
const ManageUsers = ({ setActive }) => {
  const [users, setUsers] = useState([]);

  // 🔥 Load users from signup (localStorage)
  useEffect(() => {
    const storedUsers = JSON.parse(localStorage.getItem("users")) || [];
    setUsers(storedUsers);
  }, []);

  // Block / Unblock
  const toggleBlock = (index) => {
    const updated = [...users];
    updated[index].blocked = !updated[index].blocked;
    setUsers(updated);
    localStorage.setItem("users", JSON.stringify(updated));
  };

  // Delete user
  const deleteUser = (index) => {
    const updated = users.filter((_, i) => i !== index);
    setUsers(updated);
    localStorage.setItem("users", JSON.stringify(updated));
  };

  return (
    <div className="container">
      <h2 className="page-title">Manage Users</h2>

      {users.length === 0 && (
        <p style={{ textAlign: "center" }}>No users found</p>
      )}

      {users.map((u, index) => (
        <div key={index} className="row">
          <span>{u.name}</span>

          <button onClick={() => toggleBlock(index)}>
            {u.blocked ? "Unblock" : "Block"}
          </button>

          <button
            style={{ background: "#e74c3c" }}
            onClick={() => deleteUser(index)}
          >
            Delete
          </button>
        </div>
      ))}

      <button className="back" onClick={() => setActive("dashboard")}>
        Back
      </button>
    </div>
  );
};

/* ================= RENTALS ================= */
/* ================= RENTALS ================= */
const Rentals = ({ setActive }) => {
  const [books, setBooks] = useState([]);
  const [users, setUsers] = useState([]);
  const [rentals, setRentals] = useState([]);

  useEffect(() => {
    setBooks(JSON.parse(localStorage.getItem("books")) || []);
    setUsers(JSON.parse(localStorage.getItem("users")) || []);
    setRentals(JSON.parse(localStorage.getItem("rentals")) || []);
  }, []);

  const getUserName = (email) => {
    const user = users.find((u) => u.email === email);
    return user ? user.name : "";
  };

  const approveRequest = (bookId, userEmail) => {
    const updatedBooks = books.map((b) =>
      b.id === bookId
        ? { ...b, rented: true, rentalRequest: null }
        : b
    );

    const updatedRentals = [
      ...rentals,
      { bookId, userEmail, status: "Rented" },
    ];

    setBooks(updatedBooks);
    setRentals(updatedRentals);

    localStorage.setItem("books", JSON.stringify(updatedBooks));
    localStorage.setItem("rentals", JSON.stringify(updatedRentals));
  };

  const rejectRequest = (bookId) => {
    const updatedBooks = books.map((b) =>
      b.id === bookId ? { ...b, rentalRequest: null } : b
    );

    setBooks(updatedBooks);
    localStorage.setItem("books", JSON.stringify(updatedBooks));
  };

  return (
    <div className="rental-container">
      <h2 className="page-title">Rental Status</h2>

      <p>
        <strong>Total Books:</strong> {books.length}
      </p>

      {/* TABLE HEADER */}
      <div className="table-head">
        <span>ID</span>
        <span>Book</span>
        <span>Author</span>
        <span>Genre</span>
        <span>Year</span>
        <span>Status</span>
        <span>Request / Rented By</span>
      </div>

      {books.map((b) => {
        const rental = rentals.find((r) => r.bookId === b.id);

        return (
          <div key={b.id} className="table-row">
            <span>{b.id}</span>
            <span>{b.title}</span>
            <span>{b.author}</span>
            <span>{b.genre}</span>
            <span>{b.year}</span>

            <span className={b.rented ? "rented" : "available"}>
              {b.rented ? "Rented" : "Available"}
            </span>

            {b.rented && rental ? (
              <span>{getUserName(rental.userEmail)}</span>
            ) : b.rentalRequest ? (
              <div className="actions">
                <button
                  className="approve"
                  onClick={() =>
                    approveRequest(b.id, b.rentalRequest)
                  }
                >
                  Approve
                </button>
                <button
                  className="reject"
                  onClick={() => rejectRequest(b.id)}
                >
                  Reject
                </button>
              </div>
            ) : (
              <span>No Request</span>
            )}
          </div>
        );
      })}

      <button className="back" onClick={() => setActive("dashboard")}>
        Back
      </button>
    </div>
  );
};


/* ================= EMAIL ================= */
const EmailNotify = ({ setActive }) => (
  <div className="container">
    <h2 className="page-title">Email Notification</h2>
    <p>Send reminder emails for overdue books.</p>

    <div className="btn-group">
      <button className="primary">Send Emails</button>
      <button className="back" onClick={() => setActive("dashboard")}>
        Back
      </button>
    </div>
  </div>
);