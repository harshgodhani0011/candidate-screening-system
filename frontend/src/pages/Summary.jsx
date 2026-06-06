import { useEffect, useState } from "react";
import api from "../services/api";
import { useNavigate }from "react-router-dom";
import Navbar from "../components/Navbar";

export default function Summary() {
  const navigate = useNavigate();

  const [summary, setSummary] =
    useState(null);

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {
    loadSummary();
  }, []);

  const loadSummary = async () => {

    try {

      const sessionId =
        localStorage.getItem(
          "session_id"
        );

      const response =
        await api.get(
          `/interview-summary/${sessionId}`
        );

      setSummary(
        response.data.summary
      );

    } catch (error) {

      console.error(error);

      alert(
        "Failed to load summary"
      );

    } finally {

      setLoading(false);

    }
  };

  const summaryData =
    typeof summary === "string"
      ? JSON.parse(summary)
      : summary;

  return (
    <>
    <Navbar />
    <div
      style={{
        maxWidth: "980px",
        margin: "auto",
        padding: "24px",
        fontFamily: "Arial, sans-serif"
      }}
    >
      <h1 style={{ marginBottom: "16px" }}>
        Interview Summary
      </h1>

      {loading ? (
        <p>Generating Summary...</p>
      ) : !summaryData ? (
        <p>No summary available.</p>
      ) : (
        <div
          style={{
            display: "grid",
            gap: "16px",
            wordBreak: "break-word",
            whiteSpace: "normal"
          }}
        >
          <SummaryCard
            title="Technical Knowledge"
            value={summaryData.technical_knowledge}
          />
          <SummaryCard
            title="Communication Skills"
            value={summaryData.communication_skills}
          />
          <SummaryCard
            title="Strengths"
            value={
              Array.isArray(summaryData.strengths)
                ? summaryData.strengths.join(" • ")
                : summaryData.strengths
            }
          />
          <SummaryCard
            title="Areas for Improvement"
            value={
              Array.isArray(summaryData.areas_for_improvement)
                ? summaryData.areas_for_improvement.join(" • ")
                : summaryData.areas_for_improvement
            }
          />
          <SummaryCard
            title="Overall Performance"
            value={summaryData.overall_performance}
          />
          <SummaryCard
            title="Rating"
            value={summaryData.rating}
          />
          <button onClick={() => navigate(`/report/${localStorage.getItem("session_id")}`)}>
            View Final Report 
          </button>

        </div>
      )}
    </div>
    </>
  );
}

function SummaryCard({ title, value }) {
  return (
    <div
      style={{
        background: "#fff",
        border: "1px solid #e5e7eb",
        borderRadius: "12px",
        padding: "16px",
        boxShadow: "0 2px 6px rgba(0,0,0,0.05)"
      }}
    >
      <h3 style={{ margin: "0 0 8px 0", fontSize: "18px" }}>{title}</h3>
      <p style={{ margin: 0, lineHeight: 1.5, whiteSpace: "pre-wrap" }}>{value}</p>
    </div>
    
  );
}