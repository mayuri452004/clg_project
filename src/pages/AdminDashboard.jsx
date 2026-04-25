import React, {
  useEffect
} from "react";

import {
  useNavigate,
  Link
} from "react-router-dom";

function AdminDashboard() {
  const navigate =
    useNavigate();

  useEffect(() => {
    const admin =
      sessionStorage.getItem(
        "admin"
      );

    if (!admin) {
      navigate(
        "/admin-login"
      );
    }
  }, []);

  function logout() {
    sessionStorage.removeItem(
      "admin"
    );

    navigate(
      "/admin-login"
    );
  }

  return (
    <div className="center">
      <h2>
        Admin Dashboard
      </h2>

      <Link to="/manage-subjects">
        <button>
          Manage Subjects
        </button>
      </Link>

      <Link to="/manage-questions">
        <button>
          Manage Questions
        </button>
      </Link>

      <Link to="/leaderboard">
        <button>
          View Leaderboard
        </button>
      </Link>

      <br />

      <button
        onClick={logout}
      >
        Logout
      </button>
    </div>
  );
}

export default AdminDashboard;