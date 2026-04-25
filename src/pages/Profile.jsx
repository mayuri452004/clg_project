import React, {
  useEffect,
  useState
} from "react";

import {
  useNavigate
} from "react-router-dom";

import api from "../services/api";

function Profile() {
  const navigate =
    useNavigate();

  const [data, setData] =
    useState(null);

  useEffect(() => {
    const user = JSON.parse(
      sessionStorage.getItem(
        "user"
      )
    );

    if (!user) {
      navigate("/login");
      return;
    }

    loadProfile(user.id);
  }, []);

  async function loadProfile(
    id
  ) {
    try {
      const res =
        await api.get(
          `/profile/${id}`
        );

      setData(res.data);

    } catch (error) {
      alert(
        "Profile Load Failed"
      );
    }
  }

  if (!data) {
    return (
      <h2>
        Loading...
      </h2>
    );
  }

  return (
    <div className="center">
      <h2>
        My Profile
      </h2>

      <p>
        Name:
        {
          data.student
            .name
        }
      </p>

      <p>
        Email:
        {
          data.student
            .email
        }
      </p>

      <hr />

      <h3>
        Selected Subjects
      </h3>

      {data.subjects.map(
        (
          item,
          index
        ) => (
          <p key={index}>
            {
              item.subject_name
            }
          </p>
        )
      )}

      <hr />

      <h3>
        Results
      </h3>

      {data.results.map(
        (
          item,
          index
        ) => (
          <div
            key={index}
          >
            <p>
              {
                item.subject_name
              }
            </p>

            <p>
              Score:
              {
                item.score
              } /{" "}
              {
                item.total
              }
            </p>

            <hr />
          </div>
        )
      )}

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

export default Profile;