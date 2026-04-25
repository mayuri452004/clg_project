  import React, {
    useState
  } from "react";

  import {
    useNavigate
  } from "react-router-dom";

  import api from "../services/api";

  function AdminLogin() {
    const navigate =
      useNavigate();

    const [form, setForm] =
      useState({
        email: "",
        password: ""
      });

    function handleChange(e) {
      setForm({
        ...form,
        [e.target.name]:
          e.target.value
      });
    }

    async function loginAdmin(
      e
    ) {
      e.preventDefault();

      try {
        const res =
          await api.post(
            "/admin-login",
            form
          );

        if (
          res.data.success
        ) {
          sessionStorage.setItem(
            "admin",
            "true"
          );

          navigate(
            "/admin-dashboard"
          );

        } else {
          alert(
            "Invalid Admin"
          );
        }

      } catch (error) {
        alert(
          "Login Failed"
        );
      }
    }

    return (
      <div className="center">
        <h2>
          Admin Login
        </h2>

        <form
          onSubmit={
            loginAdmin
          }
        >
          <input
            type="email"
            name="email"
            placeholder="Email"
            onChange={
              handleChange
            }
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            onChange={
              handleChange
            }
            required
          />

          <button
            type="submit"
          >
            Login
          </button>
        </form>
      </div>
    );
  }

  export default AdminLogin;