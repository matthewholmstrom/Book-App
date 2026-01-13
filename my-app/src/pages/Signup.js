import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

function SignupPage() {
  const navigate = useNavigate();

  const [newUser, setNewUser] = useState({
    username: "",
    password: "",
    first_name: "",
    last_name: ""
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setNewUser({
      ...newUser,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const response = await fetch("/api/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newUser)
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || "Signup failed");
        return;
      }

      localStorage.setItem("userId", data.data.userId);
      navigate("/converted");
    } catch (err) {
      console.error(err);
      setError("Server error. Please try again.");
    }
  };

  return (
    <div className="login-body2">
      <div className="login-page2">
        <div className="login-page-content2">
          <h1 className="homepage-title">Sign Up</h1>

          <form onSubmit={handleSubmit} className="login-form">
            <input
              type="text"
              name="first_name"
              placeholder="First Name"
              value={newUser.first_name}
              onChange={handleChange}
              required
            />

            <input
              type="text"
              name="last_name"
              placeholder="Last Name"
              value={newUser.last_name}
              onChange={handleChange}
              required
            />

            <input
              type="text"
              name="username"
              placeholder="Username"
              value={newUser.username}
              onChange={handleChange}
              required
            />

            <input
              type="password"
              name="password"
              placeholder="Password"
              value={newUser.password}
              onChange={handleChange}
              required
            />

            <button className="enter-button" type="submit">
              Sign Up
            </button>

            {error && <p className="error">{error}</p>}

            <p className="signup">
              Already have an account?{" "}
              <Link to="/login" className="signup_link">
                Log in
              </Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}

export default SignupPage;