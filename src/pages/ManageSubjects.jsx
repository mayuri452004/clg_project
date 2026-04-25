import React, {
  useEffect,
  useState
} from "react";

import {
  useNavigate
} from "react-router-dom";

import api from "../services/api";

function ManageSubjects() {
  const navigate =
    useNavigate();

  const [name, setName] =
    useState("");

  const [subjects, setSubjects] =
    useState([]);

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

    loadSubjects();
  }, []);

  async function loadSubjects() {
    const res =
      await api.get(
        "/subjects"
      );

    setSubjects(
      res.data
    );
  }

  async function addSubject(
    e
  ) {
    e.preventDefault();

    await api.post(
      "/add-subject",
      {
        subject_name:
          name
      }
    );

    setName("");

    loadSubjects();
  }

  async function deleteSubject(
    id
  ) {
    await api.delete(
      `/delete-subject/${id}`
    );

    loadSubjects();
  }

  return (
    <div className="center">
      <h2>
        Manage Subjects
      </h2>

      <form
        onSubmit={
          addSubject
        }
      >
        <input
          type="text"
          placeholder="Subject Name"
          value={name}
          onChange={(e) =>
            setName(
              e.target.value
            )
          }
          required
        />

        <button>
          Add
        </button>
      </form>

      <hr />

      {subjects.map(
        (item) => (
          <div
            key={
              item.id
            }
          >
            <p>
              {
                item.subject_name
              }
            </p>

            <button
              onClick={() =>
                deleteSubject(
                  item.id
                )
              }
            >
              Delete
            </button>
          </div>
        )
      )}
    </div>
  );
}

export default ManageSubjects;