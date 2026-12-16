import { Route, Routes } from 'react-router-dom';
import { MotionLab } from './lab/motion/MotionLab';
import { ThresholdPage } from './pages/ThresholdPage';
import { SystemsPage } from './pages/SystemsPage';
import { CaseStudyPage } from './pages/CaseStudyPage';
import { PerspectivesPage } from './pages/PerspectivesPage';
import { EnvironmentPlaceholder } from './pages/EnvironmentPlaceholder';
import { ScrollRestoration } from './components/navigation/ScrollRestoration';

function App() {
  return (
    <>
      <ScrollRestoration />
      <Routes>
      <Route path="/" element={<ThresholdPage />} />
      <Route path="/systems" element={<SystemsPage />} />
      <Route path="/systems/:slug" element={<CaseStudyPage />} />
      <Route path="/perspectives" element={<PerspectivesPage />} />
      <Route
        path="/resume"
        element={
          <EnvironmentPlaceholder
            code="DOCUMENT // 03"
            title="Resume"
            description="Foundation route for resume access."
          />
        }
      />
      {import.meta.env.DEV && <Route path="/__lab/motion" element={<MotionLab />} />}
      <Route path="*" element={<ThresholdPage />} />
    </Routes>
    </>
  );
}

export default App;
