import React, {
  useEffect,
  useState
} from "react";

import {
  useNavigate
} from "react-router-dom";

import api from "../services/api";

function Subjects() {
  const navigate = useNavigate();

  const [subjects, setSubjects] =
    useState([]);

  useEffect(() => {
    const user =
      sessionStorage.getItem("user");

    if (!user) {
      navigate("/login");
      return;
    }

    loadSubjects();
  }, [navigate]);

  async function loadSubjects() {
    try {
      const res =
        await api.get("/subjects");

      setSubjects(res.data);

    } catch (error) {
      alert("Failed to load subjects");
    }
  }

  async function selectSubject(id) {
    const user = JSON.parse(
      sessionStorage.getItem("user")
    );

    try {
      await api.post(
        "/select-subject",
        {
          student_id: user.id,
          subject_id: id
        }
      );

      alert(
        "Subject Selected"
      );

      navigate("/profile");

    } catch (error) {
      alert(
        "Selection Failed"
      );
    }
  }

  function startQuiz(subject) {
    navigate("/start-test", {
      state: {
        subjectId: subject.id,
        subjectName:
          subject.subject_name
      }
    });
  }

  return (
    <div className="center">
      <h2>All Subjects</h2>

      {subjects.map((item) => (
        <div
          key={item.id}
          style={{
            margin: "15px"
          }}
        >
          <h3>
            {item.subject_name}
          </h3>

          <button
            onClick={() =>
              selectSubject(
                item.id
              )
            }
          >
            Select
          </button>

          <button
            onClick={() =>
              startQuiz(item)
            }
          >
            Start Quiz
          </button>
        </div>
      ))}
    </div>
  );
}

export default Subjects;