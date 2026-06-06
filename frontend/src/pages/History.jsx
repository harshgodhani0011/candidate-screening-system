    import { useEffect, useState } from "react";
    import api from "../services/api";
    import Navbar from "../components/Navbar";
    import { useNavigate } from "react-router-dom";
    
    export default function History() {

    const navigate = useNavigate();

    const [sessions, setSessions] = useState([]);

    useEffect(() => {
        loadHistory();
    }, []);

    const loadHistory = async () => {

        try {

        const response =
            await api.get("/interview-history");

        setSessions(response.data);

        } catch (error) {

        console.error(error);

        alert("Failed to load history");

        }
    };


    const thStyle = {
  padding: "15px",
  textAlign: "left",
  fontSize: "15px"
};

const tdStyle = {
  padding: "15px",
  fontSize: "14px"
};

    return (
        <>
        <Navbar />  

        <div
  style={{
    maxWidth: "1100px",
    margin: "40px auto",
    padding: "20px"
  }}
>
        <div
  style={{
    background: "#fff",
    borderRadius: "12px",
    padding: "20px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.08)"
  }}    >
  <table
    style={{
      width: "100%",
      borderCollapse: "collapse"
    }}
  >
    <thead>
      <tr
        style={{
          background: "#f5f7fa"
        }}
      >
        <th style={thStyle}>Session</th>
        <th style={thStyle}>Role</th>
        <th style={thStyle}>Score</th>
        <th style={thStyle}>Result</th>
        <th style={thStyle}>Action</th>
      </tr>
    </thead>

    <tbody>
      {
      sessions.map((item) => (
        <tr
          key={item.session_id}
          style={{
            borderBottom: "1px solid #eee"
          }}
        >
          <td style={tdStyle}>
            #{item.session_id}
          </td>

          <td style={tdStyle}>
            {item.role}
          </td>

          <td style={tdStyle}>
            {item.average_score}/10
          </td>

          <td style={tdStyle}>
            <span
              style={{
                padding: "6px 12px",
                borderRadius: "20px",
                color: "white",
                fontWeight: "bold",
                background:
                  item.recommendation === "Hire"
                    ? "#16a34a"
                    : item.recommendation ===
                      "Maybe Hire"
                    ? "#f59e0b"
                    : "#dc2626"
              }}
            >
              {item.recommendation}
            </span>
          </td>

          <td style={tdStyle}>
            <button
              onClick={() =>
                navigate(
                  `/report/${item.session_id}`
                )
              }
              style={{
                background: "#2563eb",
                color: "white",
                border: "none",
                padding: "8px 16px",
                borderRadius: "8px",
                cursor: "pointer"
              }}
            >
              View Report
            </button>
          </td>
        </tr>
      ))}
    </tbody>
  </table>


        <div
  style={{
    display: "flex",
    gap: "15px",
    marginTop: "20px"
  }}
>
  <button
    onClick={() => navigate("/")}
    style={{
      padding: "10px 20px",
      cursor: "pointer"
    }}
  >
    Start New Interview
  </button>

  </div>

        </div>
        </div>
        </>
    );
    }