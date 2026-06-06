import { BrowserRouter, Routes, Route } from "react-router-dom";

import ResumeUpload from "./pages/ResumeUpload";
import Interview from "./pages/Interview";
import Summary from "./pages/Summary";
import Report from "./pages/Report";
import History from "./pages/History";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<ResumeUpload />} />
        <Route path="/interview" element={<Interview />} />
        <Route path="/summary" element={<Summary />} />
        <Route path="/report" element={<Report />} />
        <Route path="/history" element={<History />} />
        <Route path="/report/:sessionId" element={<Report />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;


