    import { useEffect, useState } from "react";
    import api from "../services/api";
    import PerformanceChart from "../components/PerformanceChart";
    import { useNavigate, useParams } from "react-router-dom";
    import Navbar from "../components/Navbar";
    import ReactMarkdown from "react-markdown";

    export default function Report() {

    const navigate = useNavigate();

    const { sessionId } = useParams();

    const [report, setReport] =
    useState(null);

    const [loading, setLoading] =
    useState(true);

    const [analytics, setAnalytics] =
    useState([]);

    

    useEffect(() => {

    loadReport();

    }, []);

    const loadReport = async () => {


    try {

    const response =
        await api.get(
        `/final-report/${sessionId}`
        );
        
        const analyticsResponse =
        await api.get(
            `/analytics/${sessionId}`
        );
        
        setAnalytics(analyticsResponse.data);

    setReport(response.data);

    } catch (error) {

    console.error(error);

    alert(
        "Failed to load report"
    );

    } finally {

    setLoading(false);

    }


    };

    if (loading) {
    return <h2>Loading Report...</h2>;
    }

    const getColor = (recommendation) => {

    if (recommendation === "Hire")
        return "green";

    if (recommendation === "Maybe Hire")
        return "orange";

    return "red";
    };

    const cardStyle = {
  background: "#fff",
  padding: "20px",
  borderRadius: "12px",
  boxShadow: "0 4px 10px rgba(0,0,0,0.08)",
  textAlign: "center",
  flex: 1
};

const buttonStyle = {
  background: "#2563eb",
  color: "white",
  border: "none",
  padding: "12px 20px",
  borderRadius: "8px",
  cursor: "pointer"
};

    return (
    <>
    <Navbar />
    <div
    style={{
    maxWidth: "900px",
    margin: "auto",
    padding: "20px"
    }}
    > 
      <div
  style={{
    display: "flex",
    gap: "20px",
    marginBottom: "30px"
  }}
>
  <div style={cardStyle}>
    <h4>Average Score</h4>
    <h2>{report.average_score}</h2>
  </div>

  <div style={cardStyle}>
    <h4>Highest Score</h4>
    <h2>{report.highest_score}</h2>
  </div>

  <div style={cardStyle}>
    <h4>Lowest Score</h4>
    <h2>{report.lowest_score}</h2>
  </div>
</div>

<div
  style={{
    display: "flex",
    gap: "20px",
    marginBottom: "30px"
  }}
>
  <div style={cardStyle}>
    <h4>Technical</h4>
    <h2>{report.technical_score}</h2>
  </div>

  <div style={cardStyle}>
    <h4>Communication</h4>
    <h2>{report.communication_score}</h2>
  </div>

  <div style={cardStyle}>
    <h4>Problem Solving</h4>
    <h2>{report.problem_solving_score}</h2>
  </div>
</div>

<h3>Confidence Score</h3>

<div
  style={{
    background: "#e5e7eb",
    borderRadius: "10px",
    overflow: "hidden",
    marginBottom: "30px"
  }}
>
  <div
    style={{
      width: `${report.confidence}%`,
      background: "#2563eb",
      color: "white",
      padding: "8px",
      textAlign: "center"
    }}
  >
    {report.confidence}%
  </div>
</div>
    <h2>Performance Trend</h2>

    <PerformanceChart
    data={analytics}
    />

    <hr />
<div
  style={{
    textAlign: "center",
    margin: "30px 0"
  }}
>
  <span
    style={{
      background:
        report.recommendation === "Hire"
          ? "#16a34a"
          : report.recommendation === "Maybe Hire"
          ? "#f59e0b"
          : "#dc2626",

      color: "white",
      padding: "12px 30px",
      borderRadius: "25px",
      fontSize: "22px",
      fontWeight: "bold"
    }}
  >
    {report.recommendation}
  </span>
</div>

    <hr />
<div
  style={{
    background: "#fff",
    padding: "25px",
    borderRadius: "12px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.08)",
    lineHeight: "1.8"
  }}
>
  <h2>AI Interview Analysis</h2>

<ReactMarkdown>
  {report.report}
</ReactMarkdown>
</div>

    <hr />

<div
  style={{
    display: "flex",
    gap: "15px",
    marginTop: "30px"
  }}
>
  <button
    onClick={() => navigate("/")}
    style={buttonStyle}
  >
    New Interview
  </button>

  <button
    onClick={() => navigate("/history")}
    style={buttonStyle}
  >
    Interview History
  </button>
</div>

    </div>
    </>

    );
    }
