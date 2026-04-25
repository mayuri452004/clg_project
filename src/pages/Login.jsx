import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../services/api";

function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: ""
  });

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  }

  async function handleLogin(e) {
    e.preventDefault();

    try {
      const res = await api.post(
        "/login",
        form
      );

      if (res.data.success) {
        sessionStorage.setItem(
          "user",
          JSON.stringify(res.data.user)
        );
        sessionStorage.setItem(
          "token",
          res.data.token
        );
        sessionStorage.setItem(
          "role",
          res.data.role
        );

        alert("Login Successful");

        if (res.data.role === "admin") {
          navigate("/admin-dashboard");
        } else {
          navigate("/dashboard");
        }

      } else {
        alert(
          res.data.message
        );
      }

    } catch (error) {
      alert("Login Failed");
    }
  }

  return (
    <div className="center">
      <h2>Login</h2>

      <form onSubmit={handleLogin}>

        <input
          type="email"
          name="email"
          placeholder="Enter Email"
          onChange={handleChange}
          required
        />

        <input
          type="password"
          name="password"
          placeholder="Enter Password"
          onChange={handleChange}
          required
        />

        <button type="submit">
          Login
        </button>

      </form>

      <p>
        New User?
        <Link to="/register">
          Register
        </Link>
      </p>
    </div>
  );
}

export default Login;