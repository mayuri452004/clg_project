import React, { useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();

  useEffect(() => {
    const user = sessionStorage.getItem("user");

    if (!user) {
      navigate("/login");
    }
  }, [navigate]);

  function logout() {
    sessionStorage.removeItem("user");

    navigate("/login");
  }

  const user = JSON.parse(
    sessionStorage.getItem("user")
  );

  return (
    <div className="center">
      <h2>
        Welcome {user?.name}
      </h2>

      <Link to="/subjects">
        <button>
          Subjects
        </button>
      </Link>

      <Link to="/profile">
        <button>
          Profile
        </button>
      </Link>

      <Link to="/leaderboard">
        <button>
          Leaderboard
        </button>
      </Link>

      <br />

      <button onClick={logout}>
        Logout
      </button>
    </div>
  );
}

export default Dashboard;