import { useNavigate } from "react-router-dom";

export default function Navbar() {

  const navigate = useNavigate();

  return (
    <nav
      style={{
        background: "#111827",
        color: "white",
        padding: "15px 30px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center"
      }}
    >
      <h2>AI Candidate Screening</h2>

      <div
        style={{
          display: "flex",
          gap: "10px"
        }}
      >
        <button
          onClick={() => navigate("/")}
        >
          Home
        </button>

        <button
          onClick={() => navigate("/history")}
        >
          History
        </button>
      </div>
    </nav>
  );
}