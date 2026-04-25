import React from "react";

import {
  useLocation,
  useNavigate
} from "react-router-dom";

function Result() {
  const navigate =
    useNavigate();

  const location =
    useLocation();

  const {
    subjectName,
    score,
    total
  } = location.state || {};

  if (!location.state) {
    return (
      <div className="center">
        <h2>
          No Result Found
        </h2>

        <button
          onClick={() =>
            navigate(
              "/dashboard"
            )
          }
        >
          Dashboard
        </button>
      </div>
    );
  }

  const wrong =
    total - score;

  const percentage =
    (
      (score / total) *
      100
    ).toFixed(2);

  let status = "";

  if (percentage >= 80) {
    status =
      "Excellent 🔥";
  } else if (
    percentage >= 60
  ) {
    status =
      "Good 👍";
  } else if (
    percentage >= 35
  ) {
    status =
      "Average 📚";
  } else {
    status =
      "Fail ❌";
  }

  return (
    <div className="center">
      <h1>
        {subjectName} Result
      </h1>

      <h2>
        Score: {score} /{" "}
        {total}
      </h2>

      <p>
        Correct: {score}
      </p>

      <p>
        Wrong: {wrong}
      </p>

      <p>
        Percentage:{" "}
        {percentage}%
      </p>

      <h3>
        {status}
      </h3>

      <button
        onClick={() =>
          navigate(
            "/profile"
          )
        }
      >
        Profile
      </button>

      <button
        onClick={() =>
          navigate(
            "/dashboard"
          )
        }
      >
        Dashboard
      </button>
    </div>
  );
}

export default Result;