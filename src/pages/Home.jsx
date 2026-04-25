import React from "react";
import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="center">
      <h1>QuizMaster</h1>
      <p>Online MCQ Exam Portal</p>

      <Link to="/login"><button>Login</button></Link>
      <Link to="/register"><button>Register</button></Link>
    </div>
  );
}

export default Home;