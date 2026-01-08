import { BrowserRouter, Routes, Route } from "react-router-dom";
import PageLayout from "./components/layout/PageLayout";
import Home from "./pages/Home";
import ProgramBuilder from "./pages/ProgramBuilder";
import Schedule from "./pages/Schedule";
import ExerciseBrowser from "./pages/ExerciseBrowser";

function App() {
  return (
    <BrowserRouter>
      <PageLayout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/program-builder" element={<ProgramBuilder />} />
          <Route path="/schedule" element={<Schedule />} />
          <Route path="/exercises" element={<ExerciseBrowser />} />
        </Routes>
      </PageLayout>
    </BrowserRouter>
  );
}

export default App;
