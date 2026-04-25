import React, {
  useEffect,
  useState
} from "react";

import {
  useNavigate
} from "react-router-dom";

import api from "../services/api";

function ManageQuestions() {
  const navigate =
    useNavigate();

  const [subjects, setSubjects] =
    useState([]);

  const [questions, setQuestions] =
    useState([]);

  const [form, setForm] =
    useState({
      subject_id: "",
      question: "",
      op1: "",
      op2: "",
      op3: "",
      op4: "",
      answer: ""
    });

  useEffect(() => {
    const admin =
      sessionStorage.getItem(
        "admin"
      );

    if (!admin) {
      navigate(
        "/admin-login"
      );
      return;
    }

    loadData();
  }, []);

  async function loadData() {
    const sub =
      await api.get(
        "/subjects"
      );

    setSubjects(
      sub.data
    );

    const que =
      await api.get(
        "/all-questions"
      );

    setQuestions(
      que.data
    );
  }

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]:
        e.target.value
    });
  }

  async function addQuestion(
    e
  ) {
    e.preventDefault();

    await api.post(
      "/add-question",
      form
    );

    setForm({
      subject_id: "",
      question: "",
      op1: "",
      op2: "",
      op3: "",
      op4: "",
      answer: ""
    });

    loadData();
  }

  async function deleteQuestion(
    id
  ) {
    await api.delete(
      `/delete-question/${id}`
    );

    loadData();
  }

  return (
    <div className="center">
      <h2>
        Manage Questions
      </h2>

      <form
        onSubmit={
          addQuestion
        }
      >

        <select
          name="subject_id"
          value={
            form.subject_id
          }
          onChange={
            handleChange
          }
          required
        >
          <option value="">
            Select Subject
          </option>

          {subjects.map(
            (
              item
            ) => (
              <option
                key={
                  item.id
                }
                value={
                  item.id
                }
              >
                {
                  item.subject_name
                }
              </option>
            )
          )}
        </select>

        <input
          name="question"
          placeholder="Question"
          value={
            form.question
          }
          onChange={
            handleChange
          }
          required
        />

        <input
          name="op1"
          placeholder="Option 1"
          value={form.op1}
          onChange={handleChange}
          required
        />

        <input
          name="op2"
          placeholder="Option 2"
          value={form.op2}
          onChange={handleChange}
          required
        />

        <input
          name="op3"
          placeholder="Option 3"
          value={form.op3}
          onChange={handleChange}
          required
        />

        <input
          name="op4"
          placeholder="Option 4"
          value={form.op4}
          onChange={handleChange}
          required
        />

        <input
          name="answer"
          placeholder="Correct Answer"
          value={
            form.answer
          }
          onChange={
            handleChange
          }
          required
        />

        <button>
          Add Question
        </button>

      </form>

      <hr />

      {questions.map(
        (item) => (
          <div
            key={item.id}
          >
            <p>
              {item.question}
            </p>

            <button
              onClick={() =>
                deleteQuestion(
                  item.id
                )
              }
            >
              Delete
            </button>

            <hr />
          </div>
        )
      )}
    </div>
  );
}

export default ManageQuestions;