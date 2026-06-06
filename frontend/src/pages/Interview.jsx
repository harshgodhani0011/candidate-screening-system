import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import Navbar from "../components/Navbar";

export default function Interview() {

  const [question, setQuestion] = useState("");

  const [answer, setAnswer] = useState("");

  const [questionCount, setQuestionCount] = useState(1);

  const [loading, setLoading] = useState(false);

  const [score, setScore] = useState(null);

  const [feedback, setFeedback] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    loadQuestion();
  }, []);

  const loadQuestion = async () => {

    try {

      setLoading(true);

      const sessionId =
        localStorage.getItem("session_id");

      const skills =
        JSON.parse(
          localStorage.getItem("skills")
        ) || [];

      const role =
        localStorage.getItem("role");

      const response =
        await api.post(
          "/generate-question",
          {
            session_id: Number(sessionId),
            role: role,
            skills: skills
          }
        );

      setQuestion(
        response.data.question
      );

    } catch (error) {

      console.error(error);

      alert(
        "Failed to generate question"
      );

    } finally {

      setLoading(false);

    }
  };

  const submitAnswer = async () => {

    if (!answer.trim()) {

      alert("Please enter an answer");

      return;
    }

    try {

      const sessionId =
        localStorage.getItem("session_id");

      const response = await api.post(
        "/submit-answer",
        {
          session_id: Number(sessionId),
          question: question,
          answer: answer
        }
      );

      setScore(response.data.score);

      setFeedback(response.data.feedback);

      if (questionCount >= 5) {

        setTimeout(() => {

          navigate("/summary");

        }, 5000);

        return;
      }

      setTimeout(() => {

        setQuestionCount(
          (prev) => prev + 1
        );

        setAnswer("");

        setScore(null);

        setFeedback("");

        loadQuestion();

      }, 5000);

    } catch (error) {

      console.error(error);

      alert(
        "Failed to submit answer"
      );

    }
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
      
      <h1>AI Interview</h1>

      <h3>
        Question {questionCount} of 5
      </h3>

      {loading ? (
        <p>Generating Question...</p>
      ) : (
        <p>{question}</p>
      )}

      <textarea
        rows="8"
        cols="80"
        value={answer}
        onChange={(e) =>
          setAnswer(e.target.value)
        }
      />

      {score !== null && (
        <div
          style={{
            marginTop: "20px",
            padding: "15px",
            border: "1px solid #ccc",
            borderRadius: "8px",
            backgroundColor: "#f8f9fa"
          }}
        >
          <h3>AI Evaluation</h3>

          <p>
            <strong>Score:</strong> {score}/10
          </p>

          <p>
            <strong>Feedback:</strong>
          </p>

          <p>{feedback}</p>

          <p>
            Next question will appear in
            5 seconds...
          </p>
        </div>
      )}

      <br />
      <br />

      <button
        onClick={submitAnswer}
        disabled={loading}
      >
        Submit Answer
      </button>
    </div>
    </>
  );
}
