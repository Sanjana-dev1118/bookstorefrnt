
import { Link } from "react-router-dom";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Auth.css";

const predefinedAdmin = {
  email: "admin@library.com",
  password: "Admin@123",
  name: "Admin",
};

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    setError("");

    if (
      email === predefinedAdmin.email &&
      password === predefinedAdmin.password
    ) {
      const adminData = {
        role: "admin",
        name: predefinedAdmin.name,
        email: predefinedAdmin.email,
      };
      localStorage.setItem("loggedInUser", JSON.stringify(adminData));
      navigate("/admindashboard", { state: adminData });
      return;
    }

    const users = JSON.parse(localStorage.getItem("users")) || [];
    const user = users.find(
      (u) => u.email === email && u.password === password
    );

    if (!user) {
      setError("Invalid email or password");
      return;
    }

    if (user.isBlocked) {
      setError("Your account has been blocked by the admin.");
      return;
    }

    const userData = {
      role: "user",
      name: user.name,
      email: user.email,
    };

    localStorage.setItem("loggedInUser", JSON.stringify(userData));
    navigate("/home", { state: userData });
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        {/* LEFT SIDE */}
        <div className="auth-left">
          <h2>Continue Your Learning Journey!</h2>
          <p>Login to access your dashboard</p>
          <img
            src="https://i.pinimg.com/736x/af/f2/8a/aff28acbd67bef1684bc93010f962db9.jpg"
            alt="login"
          />
        </div>

        {/* RIGHT SIDE */}
        <div className="auth-right">
          <form onSubmit={handleLogin}>
            <input
              type="email"
              placeholder="E-mail"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            {error && <p className="error">{error}</p>}

            <button type="submit">Login</button>

            <p className="switch">
              Don’t have an account? <Link to="/signup">Sign Up</Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
