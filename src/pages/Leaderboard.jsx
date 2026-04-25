import React, {
  useEffect,
  useState
} from "react";

import {
  useNavigate
} from "react-router-dom";

import api from "../services/api";

function Leaderboard() {
  const navigate =
    useNavigate();

  const [data, setData] =
    useState([]);

  useEffect(() => {
    loadLeaderboard();
  }, []);

  async function loadLeaderboard() {
    try {
      const res =
        await api.get(
          "/leaderboard"
        );

      setData(res.data);

    } catch (error) {
      alert(
        "Leaderboard Load Failed"
      );
    }
  }

  return (
    <div className="center">
      <h2>
        Leaderboard
      </h2>

      <table border="1">
        <thead>
          <tr>
            <th>
              Rank
            </th>
            <th>
              Name
            </th>
            <th>
              Score
            </th>
          </tr>
        </thead>

        <tbody>
          {data.map(
            (
              item,
              index
            ) => (
              <tr
                key={index}
              >
                <td>
                  {index + 1}
                </td>

                <td>
                  {
                    item.name
                  }
                </td>

                <td>
                  {
                    item.total_score
                  }
                </td>
              </tr>
            )
          )}
        </tbody>
      </table>

      <br />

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

export default Leaderboard;