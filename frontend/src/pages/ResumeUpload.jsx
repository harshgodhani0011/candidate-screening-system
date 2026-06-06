import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import Navbar from "../components/Navbar";

export default function ResumeUpload() {

  const [file, setFile] = useState(null);

  const [result, setResult] = useState(null);

  const [role, setRole] = useState("");

  const navigate = useNavigate();

  const uploadResume = async () => {

    if (!file) {
      alert("Please select a PDF file");
      return;
    }

    const formData = new FormData();

    formData.append("file", file);

    try {

      const response = await api.post(
        "/upload-resume",
        formData,
        {
          headers: {
            "Content-Type":
              "multipart/form-data"
          }
        }
      );

      setResult(response.data);

    } catch (error) {

      console.error(error);

      alert("Upload failed");
    }
  };

  const startInterview = async () => {

    if (!role.trim()) {
      alert("Please enter the role");
      return;
    }

    try {

      const response = await api.post(
        "/start-interview",
        {
          role: role,
          skills: result.skills
        }
      );

      localStorage.setItem(
        "session_id",
        response.data.session_id
      );

      localStorage.setItem(
        "skills",
        JSON.stringify(result.skills)
      );

      localStorage.setItem(
        "role",
        role
      );

      navigate("/interview");

    } catch (error) {

      console.error(error);

      alert(
        "Failed to start interview"
      );
    }
  };

  return (
    <>
      <Navbar />

      <div className="container">

        <div className="card">

          <h1>
            AI Candidate Screening System
          </h1>

          <br />

          <input
            type="file"
            accept=".pdf"
            onChange={(e) =>
              setFile(e.target.files[0])
            }
          />

          <br />
          <br />

          <button
            onClick={uploadResume}
          >
            Upload Resume
          </button>

          {result && (

            <div
              style={{
                marginTop: "30px"
              }}
            >

              <h2>
                Resume Analysis
              </h2>

              <p>
                <strong>
                  Filename:
                </strong>{" "}
                {result.filename}
              </p>

              <br />

              <p>
                <strong>
                  Skills:
                </strong>{" "}
                {result.skills.join(", ")}
              </p>

              <br />

              <h3>
                Role Applying For
              </h3>

              <input
                type="text"
                placeholder="Example: AI Engineer, Accountant, Civil Engineer, HR Executive..."
                value={role}
                onChange={(e) =>
                  setRole(e.target.value)
                }
              />

              <br />
              <br />

              <button
                onClick={startInterview}
              >
                Start Interview
              </button>

            </div>
          )}

        </div>

      </div>
    </>
  );
}