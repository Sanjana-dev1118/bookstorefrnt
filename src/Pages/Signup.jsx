// src/pages/Signup.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

import "../Pages/Signup.css";

const Signup = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    age: "",
    place: "",
    email: "",
    phone: "",
    contact: "",
    education: "",
    password: "",
    terms: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.terms) {
      alert("You must accept the terms and conditions");
      return;
    }

    try {
      const response = await fetch("http://localhost:5000/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!response.ok) throw new Error();

      alert("SignUp successful");
      navigate("/");
    } catch (error) {
      alert("SignUp failed");
    }
  };

  return (
    <div className="signup-page bg-image">
      <div className="signup-box">
        <h1>
          <strong>Signup</strong>
        </h1>

        <form onSubmit={handleSubmit}>
          <div className="field">
            <label>Name</label>
            <input
              name="name"
             
              onChange={handleChange}
              required
            />
          </div>

          <div className="field">
            <label>Age</label>
            <input
              name="age"
              type="number"
              
              onChange={handleChange}
              required
            />
          </div>

          <div className="field">
            <label>Place</label>
            <input
              name="place"
              placeholder="eg: Kerala"
              onChange={handleChange}
              required
            />
          </div>

          <div className="field">
            <label>Email</label>
            <input
              name="email"
              type="email"
              placeholder="eg: john@email.com"
              onChange={handleChange}
              required
            />
          </div>

          <div className="field">
            <label>Phone</label>
            <input
              name="phone"
              
              onChange={handleChange}
              required
            />
          </div>

          <div className="field">
            <label>Education</label>
            <input
              name="education"
              placeholder="eg: Student"
              onChange={handleChange}
              required
            />
          </div>

          <div className="field">
            <label>Password</label>
            <input
              name="password"
              type="password"
              
              onChange={handleChange}
              required
            />
          </div>

          <div className="terms">
            <input
              type="checkbox"
              name="terms"
              checked={formData.terms}
              onChange={handleChange}
            />
            <label>
              I accept If late returns or damaged books may be subject to a
              fine.
            </label>
          </div>

          <button type="submit">Sign Up</button>
        </form>
      </div>
    </div>
  );
};

export default Signup;
