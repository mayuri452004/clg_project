import React, {
  useEffect,
  useState
} from "react";

import {
  useLocation,
  useNavigate
} from "react-router-dom";

import api from "../services/api";

function StartTest() {
  const navigate = useNavigate();
  const location = useLocation();

  const {
    subjectId,
    subjectName
  } = location.state || {};

  const [questions, setQuestions] =
    useState([]);

  const [index, setIndex] =
    useState(0);

  const [score, setScore] =
    useState(0);

  useEffect(() => {
    if (!subjectId) {
      navigate("/subjects");
      return;
    }

    loadQuestions();
  }, []);

  async function loadQuestions() {
    try {
      const res =
        await api.get(
          `/questions/${subjectId}`
        );

      setQuestions(res.data);

    } catch (error) {
      alert(
        "Questions not found"
      );
    }
  }

  async function checkAnswer(
    selected
  ) {
    let newScore = score;

    if (
      selected ===
      questions[index].answer
    ) {
      newScore++;
      setScore(newScore);
    }

    if (
      index + 1 <
      questions.length
    ) {
      setIndex(index + 1);
    } else {
      submitResult(
        newScore
      );
    }
  }

  async function submitResult(
    finalScore
  ) {
    const user = JSON.parse(
      sessionStorage.getItem(
        "user"
      )
    );

    await api.post(
      "/submit-result",
      {
        student_id: user.id,
        subject_id: subjectId,
        score: finalScore,
        total:
          questions.length
      }
    );

    navigate("/result", {
      state: {
        subjectName,
        score:
          finalScore,
        total:
          questions.length
      }
    });
  }

  if (
    questions.length === 0
  ) {
    return (
      <h2>
        Loading...
      </h2>
    );
  }

  return (
    <div className="center">
      <h2>
        {subjectName}
      </h2>

      <h3>
        Question {index + 1} /
        {
          questions.length
        }
      </h3>

      <p>
        {
          questions[index]
            .question
        }
      </p>

      <button
        onClick={() =>
          checkAnswer(
            questions[index]
              .op1
          )
        }
      >
        {
          questions[index]
            .op1
        }
      </button>

      <button
        onClick={() =>
          checkAnswer(
            questions[index]
              .op2
          )
        }
      >
        {
          questions[index]
            .op2
        }
      </button>

      <button
        onClick={() =>
          checkAnswer(
            questions[index]
              .op3
          )
        }
      >
        {
          questions[index]
            .op3
        }
      </button>

      <button
        onClick={() =>
          checkAnswer(
            questions[index]
              .op4
          )
        }
      >
        {
          questions[index]
            .op4
        }
      </button>
    </div>
  );
}

export default StartTest;